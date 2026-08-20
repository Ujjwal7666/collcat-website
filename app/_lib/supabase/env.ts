import "server-only";

type SupabasePublicConfiguration = {
  url: string;
  publishableKey: string;
};

function requiredEnvironmentValue(name: "NEXT_PUBLIC_SUPABASE_URL" | "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" | "SUPABASE_SERVICE_ROLE_KEY") {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is required before Supabase integration can be used.`);
  }

  return value;
}

export function getSupabasePublicConfiguration(): SupabasePublicConfiguration {
  return {
    url: requiredEnvironmentValue("NEXT_PUBLIC_SUPABASE_URL"),
    publishableKey: requiredEnvironmentValue("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
  };
}

export function getSupabaseServiceRoleKey() {
  return requiredEnvironmentValue("SUPABASE_SERVICE_ROLE_KEY");
}
