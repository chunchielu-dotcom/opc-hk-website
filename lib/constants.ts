export const inquiryTypes = [
  "学校课程试点",
  "教师 TTT 培训",
  "企业 AI 赋能",
  "OPC 生态合作",
  "活动共办",
  "媒体采访",
  "其他"
] as const;

export const leadStatuses = ["新线索", "已联系", "跟进中", "已完成", "无效"] as const;

export type InquiryType = (typeof inquiryTypes)[number];
export type LeadStatus = (typeof leadStatuses)[number];
