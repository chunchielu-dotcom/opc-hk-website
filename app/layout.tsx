import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "GBA OPC 联盟香港 AI 赋能计划",
  description: "构建安全、合规、高效的 AI 应用服务生态"
};

const navItems = [
  ["项目概览", "/overview"],
  ["AI 课程", "/ai-courses"],
  ["企业赋能", "/enterprise"],
  ["OPC 生态", "/ecosystem"],
  ["活动案例", "/activities"],
  ["合作伙伴", "/partners"]
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/">
              <span className="brand-logo">
                <Image src="/images/gba-opc-logo.png" alt="GBA OPC 联盟" width={46} height={46} priority />
              </span>
              <span>
                GBA OPC Alliance
                <small>Hong Kong AI Empowerment</small>
              </span>
            </Link>
            <nav className="nav" aria-label="主导航">
              {navItems.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
              <Link className="nav-cta" href="/contact">
                联系我们
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="footer-inner">
            <div>
              <h2>GBA OPC 联盟香港 AI 赋能计划</h2>
              <p>面向学校、教师、中小企业与跨境 OPC 团队，提供 AI 教育、企业赋能与创新创业生态服务。</p>
            </div>
            <div>
              <h3>快速入口</h3>
              <p><Link href="/ai-courses">AI 课程</Link></p>
              <p><Link href="/enterprise">企业赋能</Link></p>
              <p><Link href="/contact">合作咨询</Link></p>
            </div>
            <div>
              <h3>联系占位</h3>
              <p>电话：待补充</p>
              <p>邮箱：contact@example.com</p>
              <p>香港运营中心：观塘 T-club，详细地址待补充</p>
            </div>
            <div>
              <h3>合作与支持机构</h3>
              <div className="footer-logos">
                <Image src="/images/gba-opc-logo.png" alt="GBA OPC 联盟" width={58} height={58} />
                <Image src="/images/hktech-logo.png" alt="香港科创协会及香港广州创新及科技协会" width={180} height={60} />
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
