import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeader } from "@/components/section-header";

export default function EnterprisePage() {
  return (
    <main>
      <PageHero
        eyebrow="Enterprise AI"
        title="HK OPC 港企 AI 超级个体赋能"
        text="面向香港中小企业主、初创团队、自由职业者、跨境创业者及转型期职场人，提供商业 AI 能力建设和资源对接。"
        image="/images/enterprise-ai-hongkong.png"
        imageAlt="香港企业 AI 赋能视觉"
      />
      <section className="section">
        <SectionHeader
          eyebrow="服务模块"
          title="从工具能力到商业转化"
          text="围绕数据安全、降本增效、商业增长和跨境资源链接，建立企业端 AI 赋能体系。"
        />
        <div className="grid cols-2">
          <article className="card">
            <h3>定制化硬件终端</h3>
            <p>支持繁体中文与英文界面、本地加密备份、企业级文件防泄露和多级权限管理。</p>
          </article>
          <article className="card">
            <h3>商业 AI 课程</h3>
            <p>从入门启航班、商业进阶班到创始人高阶研修班，产出业务工作流和转型方案。</p>
          </article>
          <article className="card">
            <h3>港企 AI 私享会</h3>
            <p>围绕行业破局、投融资对接和粤港商机，建立高价值商业连接。</p>
          </article>
          <article className="card">
            <h3>跨境订单对接</h3>
            <p>通过订单对接会、商业研学团、总包拆解和联合孵化服务，帮助项目落地内地市场。</p>
          </article>
        </div>
        <div style={{ marginTop: 28 }}>
          <Link className="button" href="/contact">预约企业赋能咨询</Link>
        </div>
      </section>
    </main>
  );
}
