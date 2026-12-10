import { getUser } from "@/lib/auth";

export async function GET() {
  try {
    const u = await getUser();
    return Response.json({ user: u ? { email: u.email } : null });
  } catch (e) {
    console.error("me:", e instanceof Error ? e.message : e);
    return Response.json({ user: null, error: "sem banco" }, { status: 503 });
  }
}
