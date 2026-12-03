import { createClient } from "@supabase/supabase-js";

const userId = process.argv[2];
const url = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!userId || !url || !serviceRoleKey) {
  console.error("Usage: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npm run grant-admin -- USER_UUID");
  process.exit(1);
}

const supabase = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data, error } = await supabase.auth.admin.getUserById(userId);
if (error) {
  console.error("Could not find user:", error.message);
  process.exit(1);
}

const currentMetadata = data.user.app_metadata ?? {};
const { error: updateError } = await supabase.auth.admin.updateUserById(userId, {
  app_metadata: { ...currentMetadata, role: "admin" },
});

if (updateError) {
  console.error("Could not assign admin role:", updateError.message);
  process.exit(1);
}

console.log(`Admin role assigned to ${data.user.email ?? userId}`);
