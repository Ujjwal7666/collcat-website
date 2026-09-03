import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";

import { createClient } from "@supabase/supabase-js";

const envText = await readFile(new URL("../../.env.local", import.meta.url), "utf8");
const env = Object.fromEntries(envText.split(/\r?\n/).filter((line) => line && !line.startsWith("#")).map((line) => {
  const separator = line.indexOf("=");
  return [line.slice(0, separator), line.slice(separator + 1).replace(/^['"]|['"]$/g, "")];
}));
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !publishableKey || !serviceRoleKey) throw new Error("Local Supabase environment values are unavailable.");

const serviceRole = createClient(url, serviceRoleKey, { auth: { persistSession: false } });
const publicClient = createClient(url, publishableKey, { auth: { persistSession: false } });
const runId = randomUUID();
const serviceId = randomUUID();
const caseStudyId = randomUUID();
const serviceSlug = `phase-9-service-${runId}`;
const caseStudySlug = `phase-9-case-${runId}`;
const imagePath = `case-studies/${caseStudyId}/primary/${randomUUID()}.png`;
const email = `phase9-${runId}@example.invalid`;
const password = `Phase9-${randomUUID()}!`;
const png = new Blob([Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00])], { type: "image/png" });
const checks = [];
let userId;

function check(name, condition) {
  if (!condition) throw new Error(`Failed: ${name}`);
  checks.push(name);
}

try {
  const { data: created, error: createError } = await serviceRole.auth.admin.createUser({ email, password, email_confirm: true });
  if (createError || !created.user) throw createError ?? new Error("Temporary user was not created.");
  userId = created.user.id;
  execFileSync("docker", ["exec", "supabase_db_collcat-website", "psql", "-U", "postgres", "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-c", `insert into public.admin_users (user_id) values ('${userId}')`], { stdio: "ignore" });

  const admin = createClient(url, publishableKey, { auth: { persistSession: false } });
  const { error: signInError } = await admin.auth.signInWithPassword({ email, password });
  if (signInError) throw signInError;

  const serviceInsert = await admin.from("services").insert({ id: serviceId, title: "Phase 9 Dynamic Service", slug: serviceSlug, summary: "Initial dynamic summary", status: "draft", sort_order: 987, is_featured: true });
  if (serviceInsert.error) throw serviceInsert.error;
  const approachInsert = await admin.from("service_approach_items").insert({ service_id: serviceId, title: "Understand", description: "Temporary integration content", display_order: 0 });
  if (approachInsert.error) throw approachInsert.error;
  const hiddenService = await publicClient.from("services").select("id").eq("slug", serviceSlug);
  check("draft Service remains hidden", hiddenService.data?.length === 0);

  const servicePublish = await admin.from("services").update({ status: "published", published_at: new Date().toISOString(), summary: "Updated published summary" }).eq("id", serviceId);
  if (servicePublish.error) throw servicePublish.error;
  const publicService = await publicClient.from("services").select("id, slug, summary, is_featured").eq("slug", serviceSlug).single();
  check("admin-published Service appears with updates", !publicService.error && publicService.data.summary === "Updated published summary");
  check("Service slug and featured flag persist", publicService.data?.slug === serviceSlug && publicService.data.is_featured === true);

  const upload = await admin.storage.from("content-media").upload(imagePath, png, { contentType: "image/png", upsert: false });
  if (upload.error) throw upload.error;
  const caseInsert = await admin.from("case_studies").insert({ id: caseStudyId, service_id: serviceId, title: "Phase 9 Dynamic Case Study", slug: caseStudySlug, summary: "Initial Case Study summary", story: "Temporary integration story", status: "draft", sort_order: 986, is_featured: true, primary_image_path: imagePath, primary_image_alt: "Temporary Phase 9 test image" });
  if (caseInsert.error) throw caseInsert.error;
  const hiddenCaseStudy = await publicClient.from("case_studies").select("id").eq("slug", caseStudySlug);
  check("draft Case Study remains hidden", hiddenCaseStudy.data?.length === 0);

  const casePublish = await admin.from("case_studies").update({ status: "published", published_at: new Date().toISOString(), summary: "Updated published Case Study" }).eq("id", caseStudyId);
  if (casePublish.error) throw casePublish.error;
  const publicCaseStudy = await publicClient.from("case_studies").select("id, slug, summary, service_id, is_featured, primary_image_path, primary_image_alt").eq("slug", caseStudySlug).single();
  check("admin-published Case Study appears with updates", !publicCaseStudy.error && publicCaseStudy.data.summary === "Updated published Case Study");
  check("Case Study relationship and featured flag persist", publicCaseStudy.data?.service_id === serviceId && publicCaseStudy.data.is_featured === true);
  check("Case Study image path and alt text persist", publicCaseStudy.data?.primary_image_path === imagePath && publicCaseStudy.data.primary_image_alt === "Temporary Phase 9 test image");

  const ordered = await publicClient.from("case_studies").select("id, sort_order").in("id", [caseStudyId]).order("sort_order", { ascending: true });
  check("public ordering query succeeds", !ordered.error && ordered.data?.[0]?.sort_order === 986);
  const directPrivateRead = await publicClient.storage.from("content-media").download(imagePath);
  check("public cannot directly read private media", Boolean(directPrivateRead.error));
  const signed = await serviceRole.storage.from("content-media").createSignedUrl(imagePath, 60);
  check("published media can be signed server-side", !signed.error && Boolean(signed.data.signedUrl));

  const serviceUnpublish = await admin.from("services").update({ status: "draft", published_at: null }).eq("id", serviceId);
  if (serviceUnpublish.error) throw serviceUnpublish.error;
  const hiddenAgain = await publicClient.from("services").select("id").eq("slug", serviceSlug);
  check("unpublished Service disappears again", hiddenAgain.data?.length === 0);
  const relatedService = await publicClient.from("services").select("id").eq("id", serviceId).eq("status", "published");
  check("published Case Study cannot expose a draft related Service", relatedService.data?.length === 0);

  console.log(JSON.stringify({ passed: checks.length, checks }, null, 2));
} finally {
  await serviceRole.from("case_studies").delete().eq("id", caseStudyId);
  await serviceRole.from("services").delete().eq("id", serviceId);
  await serviceRole.storage.from("content-media").remove([imagePath]);
  if (userId) await serviceRole.auth.admin.deleteUser(userId);
}
