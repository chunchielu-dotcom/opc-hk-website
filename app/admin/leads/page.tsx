import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { listLeads } from "@/lib/db";
import { inquiryTypes, leadStatuses } from "@/lib/constants";
import { LogoutButton } from "@/components/logout-button";

export default async function AdminLeadsPage({
  searchParams
}: {
  searchParams: Promise<{ status?: string; inquiryType?: string }>;
}) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const params = await searchParams;
  const leads = await listLeads(params.status, params.inquiryType);

  return (
    <main className="admin-shell">
      <div className="section-heading">
        <span className="eyebrow">Admin</span>
        <h1>表单线索</h1>
        <p>查看网站咨询，按咨询类型或联系状态筛选，并进入详情更新跟进状态。</p>
      </div>
      <div className="admin-actions">
        <Link className="button secondary" href="/admin/leads">全部线索</Link>
        {leadStatuses.map((status) => (
          <Link className="button ghost" key={status} href={`/admin/leads?status=${encodeURIComponent(status)}`}>
            {status}
          </Link>
        ))}
        <LogoutButton />
      </div>
      <div className="admin-actions">
        {inquiryTypes.map((type) => (
          <Link className="button ghost" key={type} href={`/admin/leads?inquiryType=${encodeURIComponent(type)}`}>
            {type}
          </Link>
        ))}
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>提交时间</th>
            <th>姓名 / 机构</th>
            <th>咨询类型</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{new Date(lead.createdAt).toLocaleString("zh-CN")}</td>
              <td>
                <strong>{lead.name}</strong>
                <br />
                {lead.organization}
              </td>
              <td>{lead.inquiryType}</td>
              <td>{lead.status}</td>
              <td>
                <Link className="button ghost" href={`/admin/leads/${lead.id}`}>
                  查看详情
                </Link>
              </td>
            </tr>
          ))}
          {!leads.length ? (
            <tr>
              <td colSpan={5}>暂无线索</td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </main>
  );
}
