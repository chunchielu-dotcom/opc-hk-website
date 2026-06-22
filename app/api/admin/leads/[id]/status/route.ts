import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { updateLeadStatus } from "@/lib/db";
import { statusSchema } from "@/lib/validation";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, message: "未登录" }, { status: 401 });
  }

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId)) {
    return NextResponse.json({ ok: false, message: "无效线索编号" }, { status: 400 });
  }

  const body = await request.json().catch(() => null);
  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "无效状态" }, { status: 400 });
  }

  const lead = await updateLeadStatus(numericId, parsed.data.status);
  if (!lead) {
    return NextResponse.json({ ok: false, message: "线索不存在" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, lead });
}
