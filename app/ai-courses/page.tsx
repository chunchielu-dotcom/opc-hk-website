import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeader } from "@/components/section-header";

const layers = [
  ["AI 基础素养", "建立 AI 概念、能力边界与安全认知。"],
  ["AI 工具应用", "掌握提示词工程、AI 辅助学习、AI 创意表达和 AI 编程入门。"],
  ["AI 伦理与社会", "理解算法公平、数据私隐、AI 与就业、AI for Good。"],
  ["AI 创新项目", "参与校园 AI 创新挑战、AI+抗震救灾黑客松和 AI 创意作品展。"]
];

export default function AiCoursesPage() {
  return (
    <main>
      <PageHero
        eyebrow="AI Courses"
        title="香港中小学生 AI 课程"
        text="课程定位为素质教育赛道，不是简单教 AI 工具，而是培养学生用 AI 思维解决真实问题。"
        image="/images/ai-courses-hongkong.png"
        imageAlt="香港现代校园 AI 课程视觉"
      />
      <section className="section">
        <SectionHeader
          eyebrow="四层模型"
          title="从认知、技能、价值观到创新实践"
          text="课程采用四层金字塔结构，按年级和学习深度灵活组合，支持学校课程植入、STEM 活动和假期训练营。"
        />
        <div className="grid cols-4">
          {layers.map(([title, text]) => (
            <article className="card" key={title}>
              <span className="tag">{title}</span>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section band">
        <SectionHeader
          eyebrow="特色项目"
          title="让学生在真实场景中应用 AI"
          text="以项目驱动和动手实践为主，理论不超过 30%，让学生在作品、比赛和团队协作中建立能力。"
        />
        <div className="grid cols-3">
          <article className="card">
            <h3>AI+抗震救灾黑客松</h3>
            <p>粤港澳中小学生组队，用 AI 工具设计灾难响应、物资调配、受灾识别等解决方案。</p>
          </article>
          <article className="card">
            <h3>AI 校园体验日</h3>
            <p>半天沉浸式活动，包含 AI 互动展区、主题工作坊和 AI 创意比赛。</p>
          </article>
          <article className="card">
            <h3>教师 TTT 培训</h3>
            <p>30 小时认证课程，覆盖 AI 基础、课堂应用、项目式学习指导和试教评核。</p>
          </article>
        </div>
        <div style={{ marginTop: 28 }}>
          <Link className="button" href="/contact">申请学校课程试点</Link>
        </div>
      </section>
    </main>
  );
}
