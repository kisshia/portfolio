// The running head of each chapter: its name on the left, a note on the right.
// (`n` is kept so sections can still pass an order, but it isn't shown.)
export default function SectionHead({ title, aside }: { n?: string; title: string; aside?: string }) {
  return (
    <div className="sec-head label" data-reveal>
      <span>{title}</span>
      {aside && <span>({aside})</span>}
    </div>
  );
}
