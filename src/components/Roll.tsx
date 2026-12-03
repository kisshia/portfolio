// Text that rolls up on hover: the word slides up and an identical copy slides in from below.
// Used inside links and buttons; the parent gets the hover via the .roll-host class.
export default function Roll({ children }: { children: string }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
}
