import "./Marquee.css";

/*
  A band of words that drifts sideways, used to separate two chapters.
  Two copies of the list sit side by side so the loop never shows a gap.
*/
export default function Marquee({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <span className="marquee__row" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <span key={i} className="marquee__item">
          <span className={i % 2 ? "it" : undefined}>{w}</span>
          <span className="marquee__star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="marquee-wrap">
      <div className={`marquee inverse${reverse ? " marquee--rev" : ""}`} role="presentation">
        <div className="marquee__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
