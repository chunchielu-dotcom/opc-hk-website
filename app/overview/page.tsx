import { PageHero } from "@/components/page-hero";
import { SectionHeader } from "@/components/section-header";

export default function OverviewPage() {
  return (
    <main>
      <PageHero
        eyebrow="Project Overview"
        title="项目概览"
        text="GBA OPC 联盟香港 AI 赋能计划面向教育、企业与青少年素质教育场景，建立从 AI 学习到项目孵化和商业转化的闭环服务体系。"
      />
      <section className="section">
        <SectionHeader
          eyebrow="战略定位"
          title="人工智能 OPC 生态社区标杆"
          text="项目以香港为桥梁、粤港澳大湾区为腹地，连接学校、企业、创业者、学术机构和产业资源。"
        />
        <div className="grid cols-2">
          <article className="card">
            <h3>核心使命</h3>
            <p>让 AI 成为每个人和每家企业的核心能力，推动香港及大湾区 AI 教育普及与产业升级。</p>
          </article>
          <article className="card">
            <h3>目标对象</h3>
            <p>香港中小学生、学校教师、教育科研人员、中小企业主、创业者、自由职业者及跨境 OPC 项目团队。</p>
          </article>
          <article className="card">
            <h3>核心价值</h3>
            <p>解决 AI 技术门槛高、培训体系碎片化、订单获取弱、跨境资源壁垒高、数据安全焦虑等问题。</p>
          </article>
          <article className="card">
            <h3>运营协同</h3>
            <p>香港运营中心负责前线服务，广州支撑中心负责课程研发和资源对接，技术团队提供硬件与安全支持。</p>
          </article>
        </div>
      </section>
      <section className="section band">
        <SectionHeader
          eyebrow="Roadmap"
          title="三年发展路径"
          text="从启动期的体系搭建，到发展期的规模化复制，再到成熟期的大湾区生态闭环。"
        />
        <div className="timeline">
          <div className="timeline-item">
            <h3>2026 启动期</h3>
            <p>完成系统 V1.0、标准课程体系和首批项目试点，建立核心运营闭环。</p>
          </div>
          <div className="timeline-item">
            <h3>2027 发展期</h3>
            <p>扩大培训、社群、活动和跨境合作规模，形成稳定品牌影响力。</p>
          </div>
          <div className="timeline-item">
            <h3>2028 成熟期</h3>
            <p>建设大湾区领先的 AI OPC 创新创业生态平台，支持更多项目孵化与商业转化。</p>
          </div>
        </div>
      </section>
    </main>
  );
}
