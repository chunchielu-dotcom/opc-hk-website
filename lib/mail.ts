import nodemailer from "nodemailer";
import type { Lead } from "@/lib/db";

function hasSmtpConfig() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASSWORD &&
      process.env.SMTP_FROM &&
      process.env.LEAD_NOTIFY_TO
  );
}

export async function notifyLead(lead: Lead) {
  if (!hasSmtpConfig()) {
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.LEAD_NOTIFY_TO,
    subject: `新的网站咨询：${lead.inquiryType}`,
    text: [
      `姓名：${lead.name}`,
      `机构：${lead.organization}`,
      `职位：${lead.role || "未填写"}`,
      `电话：${lead.phone}`,
      `邮箱：${lead.email}`,
      `咨询类型：${lead.inquiryType}`,
      `期望联系时间：${lead.preferredContactTime || "未填写"}`,
      "",
      "需求描述：",
      lead.message
    ].join("\n")
  });

  return { skipped: false };
}
