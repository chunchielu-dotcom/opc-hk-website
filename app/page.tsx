import Link from "next/link";
import Image from "next/image";
import { ServiceCard } from "@/components/service-card";
import { SectionHeader } from "@/components/section-header";

const serviceCards = [
  {
    tag: "学校与学生",
    title: "香港中小学生 AI 课程",
    text: "四层金字塔课程体系，覆盖 AI 基础素养、工具应用、伦理与社会、创新项目，支持学校试点和教师 TTT 培训。"
  },
  {
    tag: "教师与科研",
    title: "One Box 港师 AI 科研助手",
    text: "面向高校教师、科研人员与学科带头人，提供本地化、安全合规的 AI 教学科研全流程解决方案。"
  },
  {
    tag: "企业与创业者",
    title: "HK OPC 港企 AI 超级个体赋能",
    text: "面向中小企业、初创团队、自由职业者与跨境创业者，提供商业 AI 课程、硬件终端和订单对接。"
  },
  {
    tag: "跨境生态",
    title: "OPC 创业成长飞轮",
    text: "通过培训、技术赋能、订单对接和生态协同，帮助个体从学习成长走向商业变现。"
  }
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="eyebrow">GBA OPC Alliance</span>
            <h1>GBA OPC 联盟香港 AI 赋能计划</h1>
            <p>构建安全、合规、高效的 AI 应用服务生态，连接香港教育、企业赋能与粤港澳跨境创新创业资源。</p>
            <div className="hero-actions">
              <Link className="button" href="/contact">预约项目咨询</Link>
              <Link className="button secondary" href="/ai-courses">查看 AI 课程</Link>
            </div>
          </div>
          <div className="hero-panel">
            <div className="hero-visual">
              <Image src="/images/hero-hongkong-ai.png" alt="香港国际 AI 生态主视觉" width={760} height={520} priority />
            </div>
            <div className="metric">
              <strong>4</strong>
              <span>学校课程、教师科研、企业赋能、OPC 生态四条服务路径。</span>
            </div>
            <div className="metric">
              <strong>30h</strong>
              <span>教师 TTT 认证课程规划，覆盖从入门到专业发展的完整训练。</span>
            </div>
            <div className="metric">
              <strong>1-2</strong>
              <span>联系表单提交后，项目团队将在 1-2 个工作日内跟进。</span>
            </div>
          </div>
        </div>
      </section>

      <section className="brand-strip" aria-label="合作与支持机构">
        <div className="brand-strip-inner">
          <span>合作与支持机构</span>
          <Image src="/images/gba-opc-logo.png" alt="GBA OPC 联盟" width={72} height={72} />
          <Image src="/images/hktech-logo.png" alt="香港科创协会及香港广州创新及科技协会" width={240} height={80} />
        </div>
      </section>

      <section className="section">
        <SectionHeader
          eyebrow="核心服务"
          title="把项目资料转化为清晰的合作路径"
          text="网站首版围绕不同受众的真实需求组织内容，让学校、企业、创业者和合作机构快速找到下一步。"
        />
        <div className="feature-images">
          <Image src="/images/ai-courses-hongkong.png" alt="香港 AI 课程与未来教育视觉" width={900} height={560} />
          <Image src="/images/enterprise-ai-hongkong.png" alt="香港企业 AI 赋能视觉" width={900} height={560} />
          <Image src="/images/opc-ecosystem-gba.png" alt="香港与大湾区 OPC 生态视觉" width={900} height={560} />
        </div>
        <div className="grid cols-4">
          {serviceCards.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="band">
        <div className="section">
          <SectionHeader
            eyebrow="项目价值"
            title="安全合规、实战落地、跨境协同"
            text="项目以香港为核心，联动大湾区和内地城市，提供从 AI 学习、工具应用到项目孵化和商业转化的闭环服务。"
          />
          <div className="grid cols-3">
            {["权威背书与渠道合作", "体系化 AI 课程与训练营", "硬件终端与本地化支持", "活动社群与私享会", "订单对接与项目孵化", "粤港澳双向交流"].map((item) => (
              <div className="card" key={item}>
                <h3>{item}</h3>
                <p>围绕香港教育和企业场景，沉淀可持续运营的 AI 赋能体系。</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
