export default function FlyingLetters({ text }: { text: string }) {
  const letters = text.split("");

  return (
    <span className="letters" aria-hidden="true">
      {letters.map((letter, index) => <span key={index}>{letter}</span>)}
    </span>
  );
}
