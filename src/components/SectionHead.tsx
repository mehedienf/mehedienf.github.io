export default function SectionHead({
  title,
  intro,
}: {
  title: string;
  intro: string;
}) {
  return (
    <header className="sec-head">
      <h2>{title}</h2>
      <p>{intro}</p>
    </header>
  );
}
