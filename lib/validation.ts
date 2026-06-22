import { z } from "zod";
import { inquiryTypes, leadStatuses } from "@/lib/constants";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "请填写姓名").max(80),
  organization: z.string().trim().min(1, "请填写机构").max(160),
  role: z.string().trim().max(120).optional().default(""),
  phone: z.string().trim().min(1, "请填写电话").max(80),
  email: z.string().trim().email("请填写有效邮箱").max(160),
  inquiryType: z.enum(inquiryTypes),
  message: z.string().trim().min(1, "请填写需求描述").max(2000),
  preferredContactTime: z.string().trim().max(160).optional().default("")
});

export const statusSchema = z.object({
  status: z.enum(leadStatuses)
});
