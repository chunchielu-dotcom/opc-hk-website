import { AdminLoginForm } from "@/components/admin-login-form";

export default function AdminLoginPage() {
  return (
    <main className="admin-shell">
      <div className="section-heading">
        <span className="eyebrow">Admin</span>
        <h1>线索管理后台</h1>
        <p>请输入环境变量中配置的管理员账号和密码。</p>
      </div>
      <div style={{ maxWidth: 460 }}>
        <AdminLoginForm />
      </div>
    </main>
  );
}
