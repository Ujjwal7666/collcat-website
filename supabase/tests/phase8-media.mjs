import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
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
const anonymous = createClient(url, publishableKey, { auth: { persistSession: false } });
const runId = randomUUID();
const email = `phase8-${runId}@example.invalid`;
const password = `Phase8-${randomUUID()}!`;
const png = new Blob([Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00])], { type: "image/png" });
const serviceId = randomUUID();
const caseStudyId = randomUUID();
const servicePath1 = `services/${serviceId}/primary/${randomUUID()}.png`;
const servicePath2 = `services/${serviceId}/primary/${randomUUID()}.png`;
const caseStudyPath = `case-studies/${caseStudyId}/primary/${randomUUID()}.png`;
const checks = [];
let userId;
let admin;

function check(name, condition) {
  if (!condition) throw new Error(`Failed: ${name}`);
  checks.push(name);
}

try {
  const { data: created, error: createError } = await serviceRole.auth.admin.createUser({ email, password, email_confirm: true });
  if (createError || !created.user) throw createError ?? new Error("Test user was not created.");
  userId = created.user.id;

  const nonAdmin = createClient(url, publishableKey, { auth: { persistSession: false } });
  const { error: signInError } = await nonAdmin.auth.signInWithPassword({ email, password });
  if (signInError) throw signInError;

  const anonymousUpload = await anonymous.storage.from("content-media").upload(`phase8-anon/${runId}.png`, png, { contentType: "image/png" });
  check("anonymous upload rejected", Boolean(anonymousUpload.error));
  const nonAdminUpload = await nonAdmin.storage.from("content-media").upload(`phase8-non-admin/${runId}.png`, png, { contentType: "image/png" });
  check("authenticated non-administrator upload rejected", Boolean(nonAdminUpload.error));

  execFileSync("docker", ["exec", "supabase_db_collcat-website", "psql", "-U", "postgres", "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-c", `insert into public.admin_users (user_id) values ('${userId}')`], { stdio: "ignore" });
  await nonAdmin.auth.refreshSession();
  admin = nonAdmin;

  const firstUpload = await admin.storage.from("content-media").upload(servicePath1, png, { contentType: "image/png", upsert: false });
  const caseUpload = await admin.storage.from("content-media").upload(caseStudyPath, png, { contentType: "image/png", upsert: false });
  check("administrator Storage upload succeeds", !firstUpload.error && !caseUpload.error);

  const serviceInsert = await admin.from("services").insert({ id: serviceId, title: `Phase 8 service ${runId}`, slug: `phase-8-service-${runId}`, summary: "Phase 8 media validation", status: "published", published_at: new Date().toISOString(), primary_image_path: servicePath1, primary_image_alt: "Phase 8 validation image" });
  if (serviceInsert.error) throw serviceInsert.error;
  const caseInsert = await admin.from("case_studies").insert({ id: caseStudyId, title: `Phase 8 case ${runId}`, slug: `phase-8-case-${runId}`, summary: "Phase 8 media validation", story: "Temporary validation record", status: "draft", primary_image_path: caseStudyPath, primary_image_alt: "Phase 8 validation image" });
  if (caseInsert.error) throw caseInsert.error;
  check("database media references persist", true);

  const { data: publicServices } = await anonymous.from("services").select("primary_image_path").eq("id", serviceId);
  const { data: publicDraftCases } = await anonymous.from("case_studies").select("id").eq("id", caseStudyId);
  check("published content is publicly readable", publicServices?.[0]?.primary_image_path === servicePath1);
  check("draft content remains hidden", publicDraftCases?.length === 0);

  const directDownload = await anonymous.storage.from("content-media").download(servicePath1);
  check("private object is not directly downloadable", Boolean(directDownload.error));
  const { data: signed, error: signedError } = await serviceRole.storage.from("content-media").createSignedUrl(servicePath1, 60);
  if (signedError || !signed.signedUrl) throw signedError ?? new Error("Signed URL was not created.");
  const signedResponse = await fetch(signed.signedUrl);
  check("signed public delivery succeeds", signedResponse.ok);

  const replacementUpload = await admin.storage.from("content-media").upload(servicePath2, png, { contentType: "image/png", upsert: false });
  if (replacementUpload.error) throw replacementUpload.error;
  const replacementUpdate = await admin.from("services").update({ primary_image_path: servicePath2, primary_image_alt: "Replacement validation image" }).eq("id", serviceId);
  if (replacementUpdate.error) throw replacementUpdate.error;
  const oldRemoval = await admin.storage.from("content-media").remove([servicePath1]);
  if (oldRemoval.error) throw oldRemoval.error;
  const oldDownload = await serviceRole.storage.from("content-media").download(servicePath1);
  const replacementDownload = await serviceRole.storage.from("content-media").download(servicePath2);
  check("replacement removes only the prior object", Boolean(oldDownload.error) && !replacementDownload.error);

  const removalUpdate = await admin.from("case_studies").update({ primary_image_path: null, primary_image_alt: null }).eq("id", caseStudyId);
  if (removalUpdate.error) throw removalUpdate.error;
  const objectRemoval = await admin.storage.from("content-media").remove([caseStudyPath]);
  if (objectRemoval.error) throw objectRemoval.error;
  const { data: removedReference } = await admin.from("case_studies").select("primary_image_path, primary_image_alt").eq("id", caseStudyId).single();
  check("removal clears the database reference and object", removedReference?.primary_image_path === null && removedReference.primary_image_alt === null);

  const invalidAltInsert = await admin.from("case_studies").insert({ title: "Invalid alt", slug: `invalid-alt-${runId}`, summary: "Validation", story: "Validation", primary_image_path: `case-studies/${randomUUID()}/primary/test.png`, primary_image_alt: null });
  check("database rejects an image reference without alt text", Boolean(invalidAltInsert.error));

  console.log(JSON.stringify({ passed: checks.length, checks }, null, 2));
} finally {
  await serviceRole.from("case_studies").delete().eq("id", caseStudyId);
  await serviceRole.from("services").delete().eq("id", serviceId);
  await serviceRole.storage.from("content-media").remove([servicePath1, servicePath2, caseStudyPath]);
  if (userId) await serviceRole.auth.admin.deleteUser(userId);
}
