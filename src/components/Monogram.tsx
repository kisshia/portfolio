// The KD monogram: a geometric K and D that share one vertical stem.
export default function Monogram({ size = 28, title = "Kisshia De Jesus" }: { size?: number; title?: string }) {
  return (
    <svg
      width={size * 1.25}
      height={size}
      viewBox="0 0 50 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="square"
      role="img"
      aria-label={title}
    >
      {/* K */}
      <path d="M3 2v36M3 21L19 2M10.5 13.5L21 38" />
      {/* D, its stem shared with the end of the K's leg */}
      <path d="M27 2v36h6c8.8 0 14-7.2 14-18S41.8 2 33 2h-6z" />
    </svg>
  );
}
