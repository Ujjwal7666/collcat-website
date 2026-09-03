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

const root = createClient(url, serviceRoleKey, { auth: { persistSession: false } });
const runId = randomUUID();
const password = `Crud-${randomUUID()}!`;
const png = new Blob([Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00])], { type: "image/png" });
const ids = { team: randomUUID(), client: randomUUID(), service: randomUUID(), caseStudy: randomUUID(), enquiry: randomUUID() };
const paths = {
  team: `team-members/${ids.team}/profile/${randomUUID()}.png`,
  client: `clients/${ids.client}/logo/${randomUUID()}.png`,
  service: `services/${ids.service}/primary/${randomUUID()}.png`,
  caseStudy: `case-studies/${ids.caseStudy}/primary/${randomUUID()}.png`,
  unrelated: `clients/${randomUUID()}/logo/${randomUUID()}.png`,
};
const checks = [];
const users = [];
let admin;

function check(name, condition) {
  if (!condition) throw new Error(`Failed: ${name}`);
  checks.push(name);
}

async function userClient(label, isAdmin) {
  const email = `crud-${label}-${runId}@example.invalid`;
  const { data, error } = await root.auth.admin.createUser({ email, password, email_confirm: true });
  if (error || !data.user) throw error ?? new Error("Test user creation failed.");
  users.push(data.user.id);
  if (isAdmin) {
    execFileSync("docker", ["exec", "supabase_db_collcat-website", "psql", "-U", "postgres", "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-c", `insert into public.admin_users (user_id) values ('${data.user.id}')`], { stdio: "ignore" });
  }
  const client = createClient(url, publishableKey, { auth: { persistSession: false } });
  const signedIn = await client.auth.signInWithPassword({ email, password });
  if (signedIn.error) throw signedIn.error;
  return client;
}

try {
  const nonAdmin = await userClient("member", false);
  admin = await userClient("admin", true);

  for (const path of Object.values(paths)) {
    const upload = await admin.storage.from("content-media").upload(path, png, { contentType: "image/png" });
    if (upload.error) throw upload.error;
  }
  const teamInsert = await admin.from("team_members").insert({ id: ids.team, name: "CRUD audit member", title: "Temporary", status: "published", image_path: paths.team });
  const clientInsert = await admin.from("clients").insert({ id: ids.client, name: "CRUD audit client", status: "published", logo_path: paths.client });
  if (teamInsert.error || clientInsert.error) throw teamInsert.error ?? clientInsert.error;

  const deniedTeamDelete = await nonAdmin.from("team_members").delete().eq("id", ids.team).select("id");
  const deniedClientDelete = await nonAdmin.from("clients").delete().eq("id", ids.client).select("id");
  check("non-administrator Team delete rejected", Boolean(deniedTeamDelete.error) || deniedTeamDelete.data?.length === 0);
  check("non-administrator Client delete rejected", Boolean(deniedClientDelete.error) || deniedClientDelete.data?.length === 0);

  const teamDelete = await admin.from("team_members").delete().eq("id", ids.team);
  if (teamDelete.error) throw teamDelete.error;
  const teamMediaDelete = await admin.storage.from("content-media").remove([paths.team]);
  if (teamMediaDelete.error) throw teamMediaDelete.error;
  const clientDelete = await admin.from("clients").delete().eq("id", ids.client);
  if (clientDelete.error) throw clientDelete.error;
  const clientMediaDelete = await admin.storage.from("content-media").remove([paths.client]);
  if (clientMediaDelete.error) throw clientMediaDelete.error;
  const [teamObjects, clientObjects, unrelatedObject, publicTeam, publicClient] = await Promise.all([
    root.storage.from("content-media").list(`team-members/${ids.team}/profile`),
    root.storage.from("content-media").list(`clients/${ids.client}/logo`),
    root.storage.from("content-media").download(paths.unrelated),
    admin.from("team_members").select("id").eq("id", ids.team),
    admin.from("clients").select("id").eq("id", ids.client),
  ]);
  const teamFile = paths.team.split("/").at(-1);
  const clientFile = paths.client.split("/").at(-1);
  if (publicTeam.error || publicClient.error) throw publicTeam.error ?? publicClient.error;
  check("authorized Team delete removes row and owned media", publicTeam.data.length === 0 && !teamObjects.error && !teamObjects.data.some(({ name }) => name === teamFile));
  check("authorized Client delete removes row and owned media", publicClient.data.length === 0 && !clientObjects.error && !clientObjects.data.some(({ name }) => name === clientFile));
  check("deletion leaves unrelated media intact", !unrelatedObject.error);

  const serviceInsert = await admin.from("services").insert({ id: ids.service, title: "CRUD relationship audit", slug: `crud-${runId}`, summary: "Temporary", status: "published", published_at: new Date().toISOString(), primary_image_path: paths.service, primary_image_alt: "Temporary audit image" });
  if (serviceInsert.error) throw serviceInsert.error;
  const childInserts = await Promise.all([
    admin.from("service_approach_items").insert({ service_id: ids.service, title: "Approach", description: "Temporary", display_order: 0 }),
    admin.from("service_offerings").insert({ service_id: ids.service, title: "Offering", description: "Temporary", display_order: 0 }),
    admin.from("case_studies").insert({ id: ids.caseStudy, service_id: ids.service, title: "CRUD related case", slug: `crud-case-${runId}`, summary: "Temporary", story: "Temporary", status: "published", published_at: new Date().toISOString(), primary_image_path: paths.caseStudy, primary_image_alt: "Temporary audit image" }),
  ]);
  if (childInserts.some(({ error }) => error)) throw childInserts.find(({ error }) => error)?.error;
  const serviceDelete = await admin.from("services").delete().eq("id", ids.service);
  if (serviceDelete.error) throw serviceDelete.error;
  const [approaches, offerings, relatedCase] = await Promise.all([
    admin.from("service_approach_items").select("id").eq("service_id", ids.service),
    admin.from("service_offerings").select("id").eq("service_id", ids.service),
    admin.from("case_studies").select("service_id").eq("id", ids.caseStudy).single(),
  ]);
  check("Service foreign keys cascade children and preserve related Case Study", approaches.data?.length === 0 && offerings.data?.length === 0 && relatedCase.data?.service_id === null);

  const serviceMediaDelete = await admin.storage.from("content-media").remove([paths.service]);
  if (serviceMediaDelete.error) throw serviceMediaDelete.error;
  const caseDelete = await admin.from("case_studies").delete().eq("id", ids.caseStudy);
  if (caseDelete.error) throw caseDelete.error;
  const caseMediaDelete = await admin.storage.from("content-media").remove([paths.caseStudy]);
  if (caseMediaDelete.error) throw caseMediaDelete.error;
  const [serviceFiles, caseFiles, deletedCase] = await Promise.all([
    root.storage.from("content-media").list(`services/${ids.service}/primary`),
    root.storage.from("content-media").list(`case-studies/${ids.caseStudy}/primary`),
    admin.from("case_studies").select("id").eq("id", ids.caseStudy),
  ]);
  check("authorized Service delete removes row, children, and owned media", !serviceFiles.data?.some(({ name }) => paths.service.endsWith(name)));
  check("authorized Case Study delete removes row and owned media", deletedCase.data?.length === 0 && !caseFiles.data?.some(({ name }) => paths.caseStudy.endsWith(name)));

  execFileSync("docker", ["exec", "supabase_db_collcat-website", "psql", "-U", "postgres", "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-c", `insert into public.enquiries (id, first_name, last_name, email, title, company) values ('${ids.enquiry}', 'CRUD', 'Audit', 'crud@example.invalid', 'Temporary', 'Temporary')`], { stdio: "ignore" });
  const deniedEnquiryDelete = await nonAdmin.from("enquiries").delete().eq("id", ids.enquiry).select("id");
  check("non-administrator Enquiry delete rejected", Boolean(deniedEnquiryDelete.error) || deniedEnquiryDelete.data?.length === 0);
  const adminEnquiryDelete = await admin.from("enquiries").delete().eq("id", ids.enquiry);
  if (adminEnquiryDelete.error) throw adminEnquiryDelete.error;
  const deletedEnquiry = await admin.from("enquiries").select("id").eq("id", ids.enquiry);
  check("Administrator Enquiry delete succeeds", deletedEnquiry.data?.length === 0);

  console.log(JSON.stringify({ passed: checks.length, checks }, null, 2));
} finally {
  await root.from("case_studies").delete().eq("id", ids.caseStudy);
  await root.from("services").delete().eq("id", ids.service);
  if (admin) {
    await admin.from("team_members").delete().eq("id", ids.team);
    await admin.from("clients").delete().eq("id", ids.client);
  }
  await root.storage.from("content-media").remove(Object.values(paths));
  for (const id of users) await root.auth.admin.deleteUser(id);
}
