import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { SectionHeader } from "@/components/section-header";

const partners = [
  ["指导与渠道", "香港科创协会、香港教育工作者联会等资源，为项目提供政策对接、渠道触达和行业背书。"],
  ["学术认证", "香港中文大学科技创新中心参与课程认证支持，增强课程体系专业度。"],
  ["技术支持", "OKKclaw 研发团队提供硬件定制、软件开发、安全服务和技术支援。"],
  ["线下场地", "香港观塘 T-club 支持课程培训、沙龙、工作坊和线下活动落地。"],
  ["高校合作", "广州大学等资源可参与发证、赛事、黑客松和粤港澳青少年活动。"],
  ["生态伙伴", "行业商会、中小企业协会、教育协会及企业导师共同推动项目落地。"]
];

export default function PartnersPage() {
  return (
    <main>
      <PageHero
        eyebrow="Partners"
        title="合作伙伴"
        text="网站通过合作伙伴页面增强可信度，并承接学校、企业、机构、媒体和生态资源合作。"
        image="/images/opc-ecosystem-gba.png"
        imageAlt="香港与大湾区合作生态视觉"
      />
      <section className="section">
        <SectionHeader eyebrow="合作生态" title="背书、认证、渠道、场地和学术资源" text="首版重点展示已提供的机构标识与合作方向，强化香港本地资源和大湾区生态连接。" />
        <div className="logo-wall">
          <article className="logo-card">
            <Image src="/images/gba-opc-logo.png" alt="GBA OPC 联盟" width={120} height={120} />
            <div>
              <h3>GBA OPC 联盟</h3>
              <p>面向大湾区 AI 教育、企业赋能与 OPC 创业生态的项目发起和运营主体。</p>
            </div>
          </article>
          <article className="logo-card wide">
            <Image src="/images/hktech-logo.png" alt="香港科创协会及香港广州创新及科技协会" width={260} height={86} />
            <div>
              <h3>香港科创协会 / 香港广州创新及科技协会</h3>
              <p>连接香港科创、教育、产业与跨境创新资源，为项目提供本地化合作背书。</p>
            </div>
          </article>
        </div>
        <div className="grid cols-3">
          {partners.map(([title, text]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 28 }}>
          <Link className="button" href="/contact">联系合作</Link>
        </div>
      </section>
    </main>
  );
}
