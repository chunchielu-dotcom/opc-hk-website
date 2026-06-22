import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getLead } from "@/lib/db";
import { LeadStatusForm } from "@/components/lead-status-form";

export default async function AdminLeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const lead = await getLead(Number(id));
  if (!lead) {
    notFound();
  }

  return (
    <main className="admin-shell">
      <Link className="button ghost" href="/admin/leads">返回线索列表</Link>
      <div className="section-heading">
        <span className="eyebrow">Lead Detail</span>
        <h1>{lead.name}</h1>
        <p>{lead.organization}</p>
      </div>
      <section className="card">
        <p><strong>职位：</strong>{lead.role || "未填写"}</p>
        <p><strong>电话：</strong>{lead.phone}</p>
        <p><strong>邮箱：</strong>{lead.email}</p>
        <p><strong>咨询类型：</strong>{lead.inquiryType}</p>
        <p><strong>期望联系时间：</strong>{lead.preferredContactTime || "未填写"}</p>
        <p><strong>提交时间：</strong>{new Date(lead.createdAt).toLocaleString("zh-CN")}</p>
        <p><strong>需求描述：</strong></p>
        <p>{lead.message}</p>
        <LeadStatusForm id={lead.id} status={lead.status} />
      </section>
    </main>
  );
}
