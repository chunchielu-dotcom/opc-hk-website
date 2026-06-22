import { PageHero } from "@/components/page-hero";
import { SectionHeader } from "@/components/section-header";

const activities = [
  ["校园体验日", "AI 互动展区、主题工作坊和 AI 创意比赛，适合学校科技日或开放日。"],
  ["AI 暑期训练营", "5 天全天制训练营，从基础、工具、选题、开发到成果路演。"],
  ["港师 AI 私享会", "每周主题研讨、每月名师分享，覆盖教学提效和科研写作。"],
  ["港企 AI 私享会", "面向中小企业和创业者，连接行业破局、投融资和粤港商机。"],
  ["黑客松", "以 AI+抗震救灾等公共议题组织跨区域学生项目实践。"],
  ["商业研学团", "组织香港 OPC 赴大湾区内地城市参访，链接一手产业资源。"]
];

export default function ActivitiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Activities"
        title="活动与案例"
        text="首版网站预留活动和案例展示入口，后续持续发布校园试点、训练营、沙龙、黑客松和标杆合作成果。"
      />
      <section className="section">
        <SectionHeader eyebrow="活动矩阵" title="让项目保持可见、可信、可参与" text="活动页面用于持续呈现项目活跃度，为学校和企业提供真实参考。" />
        <div className="grid cols-3">
          {activities.map(([title, text]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
