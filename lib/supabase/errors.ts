/** Normalize low-level Supabase/network failures into actionable messages. */
export function rethrowSupabaseError(error: unknown): never {
  const message = error instanceof Error ? error.message : String(error);

  if (
    message.includes("fetch failed") ||
    message.includes("ECONNREFUSED") ||
    message.includes("ENOTFOUND")
  ) {
    throw new Error(
      "Cannot connect to Supabase. Start local Supabase or verify NEXT_PUBLIC_SUPABASE_URL in .env.local."
    );
  }

  throw error instanceof Error ? error : new Error(message);
}
