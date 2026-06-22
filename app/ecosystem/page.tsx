import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeader } from "@/components/section-header";

const steps = [
  ["需求汇入", "政府、企业和合作机构需求进入标准化需求池。"],
  ["执委总包", "执行委员认领大型业务并拆解为可交付模块。"],
  ["OPC 竞标", "超级个体根据能力自由竞标并完成具体任务。"],
  ["验收结算", "平台完成质量验收、状态记录和资金结算。"]
];

export default function EcosystemPage() {
  return (
    <main>
      <PageHero
        eyebrow="OPC Ecosystem"
        title="AI OPC 创业生态"
        text="通过培训、技术赋能、订单对接和生态协同，帮助个体从学习成长走向商业变现。"
        image="/images/opc-ecosystem-gba.png"
        imageAlt="香港与大湾区 OPC 生态视觉"
      />
      <section className="section">
        <SectionHeader
          eyebrow="成长飞轮"
          title="培训、赋能、订单、生态"
          text="联盟聚焦 AI 赋能 OPC 创业，不重复传统孵化基地基础行政服务，而是补充专业能力和商业化闭环。"
        />
        <div className="grid cols-4">
          {["AI 技能培训", "AI 技术赋能", "商业订单对接", "生态协同发展"].map((title) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>围绕 OPC 从入门学习到商业变现的关键环节提供服务。</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section band">
        <SectionHeader eyebrow="订单流转" title="标准化业务流转机制" text="用线上化、标准化流程降低协作成本，提高项目交付质量。" />
        <div className="timeline">
          {steps.map(([title, text]) => (
            <div className="timeline-item" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <Link className="button" href="/contact">咨询 OPC 生态合作</Link>
      </section>
    </main>
  );
}
