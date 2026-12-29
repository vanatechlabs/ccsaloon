// "Crafted With Intention" with highlight "Intention" → Crafted With <em>Intention</em>,
// as the About page headings show their gold word.
export function GoldText({ text, highlight, className }: { text: string; highlight?: string; className: string }) {
  const at = highlight ? text.lastIndexOf(highlight) : -1;
  if (!highlight || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em className={className}>{highlight}</em>
      {text.slice(at + highlight.length)}
    </>
  );
}
