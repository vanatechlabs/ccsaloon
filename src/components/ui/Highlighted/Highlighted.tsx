// A heading with its highlight (set in the admin) in the glow colour.
export function Highlighted({ text, highlight, className = "text-gradient-glow", as: Tag = "span" }: {
  text: string;
  highlight?: string;
  className?: string;
  as?: "span" | "em";
}) {
  const index = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || index < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <Tag className={className}>{highlight}</Tag>
      {text.slice(index + highlight.length)}
    </>
  );
}
