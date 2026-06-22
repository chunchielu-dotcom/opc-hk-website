import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="page-hero">
      <div className="section page-hero-inner">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
        {image ? (
          <div className="page-hero-image">
            <Image src={image} alt={imageAlt ?? title} width={900} height={560} priority />
          </div>
        ) : null}
      </div>
    </section>
  );
}
