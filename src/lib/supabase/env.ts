const PLACEHOLDER_SUPABASE_URL = "https://your-project-id.supabase.co";
const PLACEHOLDER_SUPABASE_ANON_KEY = "your-anon-key-here";

export interface SupabaseEnv {
  url: string;
  anonKey: string;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Đọc và kiểm tra cặp biến môi trường Supabase công khai.
 * Trả về `null` nếu thiếu, là giá trị mẫu trong `.env.example`, hoặc URL không hợp lệ.
 */
export function getSupabaseEnv(): SupabaseEnv | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";

  if (!url || !anonKey) {
    return null;
  }

  if (
    url === PLACEHOLDER_SUPABASE_URL ||
    anonKey === PLACEHOLDER_SUPABASE_ANON_KEY
  ) {
    return null;
  }

  if (!isValidHttpUrl(url)) {
    return null;
  }

  return { url, anonKey };
}

/** Kiểm tra xem biến môi trường Supabase đã được cấu hình hợp lệ hay chưa. */
export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv() !== null;
}

/**
 * Lấy biến môi trường Supabase bắt buộc cho `createClient()`.
 * Ném lỗi rõ ràng khi chưa cấu hình hoặc vẫn dùng giá trị mẫu.
 */
export function requireSupabaseEnv(): SupabaseEnv {
  const env = getSupabaseEnv();
  if (!env) {
    throw new Error(
      "Thiếu hoặc chưa cập nhật giá trị hợp lệ cho NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_ANON_KEY trong .env.local"
    );
  }
  return env;
}
