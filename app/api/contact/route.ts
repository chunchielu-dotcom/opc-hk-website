import { NextResponse } from "next/server";
import { createLead } from "@/lib/db";
import { notifyLead } from "@/lib/mail";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message ?? "提交内容不完整" },
      { status: 400 }
    );
  }

  try {
    const lead = await createLead(parsed.data);

    try {
      await notifyLead(lead);
    } catch (error) {
      console.error("邮件通知发送失败，线索已保存", error);
    }

    return NextResponse.json({ ok: true, message: "提交成功，项目团队将在 1-2 个工作日内联系。" });
  } catch (error) {
    console.error("线索保存失败", error);
    return NextResponse.json({ ok: false, message: "提交失败，请稍后重试。" }, { status: 500 });
  }
}
