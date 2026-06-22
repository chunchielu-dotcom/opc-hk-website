export function ServiceCard({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <article className="card">
      <span className="tag">{tag}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
