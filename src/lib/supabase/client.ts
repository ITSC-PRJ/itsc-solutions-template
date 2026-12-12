import { createBrowserClient } from "@supabase/ssr";
import { isSupabaseConfigured, requireSupabaseEnv } from "@/lib/supabase/env";

export { isSupabaseConfigured };

/** Tạo Supabase client dùng trong Client Components ("use client"). */
export function createClient() {
  const { url, anonKey } = requireSupabaseEnv();
  return createBrowserClient(url, anonKey);
}
