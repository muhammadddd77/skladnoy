export default function LoginSuccess({ onEnd }: { onEnd: () => void }) {
  return (
    <div className="success" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
      <svg viewBox="0 0 60 44">
        <path d="M8 23 L23 37 L52 7" />
      </svg>
      <div className="curtain" onAnimationEnd={onEnd} />
    </div>
  );
}
