import { NextResponse } from "next/server";
import { createAdminSession, verifyAdminCredentials } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const username = String(body?.username ?? "");
  const password = String(body?.password ?? "");

  if (!verifyAdminCredentials(username, password)) {
    return NextResponse.json({ ok: false, message: "账号或密码不正确" }, { status: 401 });
  }

  await createAdminSession();
  return NextResponse.json({ ok: true });
}
