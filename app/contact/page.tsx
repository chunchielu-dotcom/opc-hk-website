import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="联系我们"
        text="如需了解学校 AI 课程试点、教师培训、企业 AI 赋能或跨境 OPC 合作，请留下联系方式，项目团队将根据您的需求安排专人跟进。"
      />
      <section className="section">
        <div className="form-shell">
          <aside className="card">
            <span className="tag">联系占位</span>
            <h2>项目团队将在 1-2 个工作日内联系</h2>
            <p>电话：待补充</p>
            <p>邮箱：contact@example.com</p>
            <p>微信 / WhatsApp：待补充</p>
            <p>香港运营中心：观塘 T-club，详细地址待补充</p>
          </aside>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
