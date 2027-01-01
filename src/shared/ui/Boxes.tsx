type Props = {
  place: "rack" | "pallet";
  count: number;
};

export default function Boxes({ place, count }: Props) {
  const boxes: number[] = [];
  const rows = place === "rack" ? 3 : 4;

  for (let i = 0; i < count; i++) boxes.push(i);

  return (
    <div className={"boxes boxes-" + place} aria-hidden="true">
      {boxes.map((index) => {
        const left = (index % 4) * (100 / 3);
        const top = Math.floor(index / 4) * (100 / (rows - 1));

        return <i key={index} style={{ backgroundPosition: left + "% " + top + "%", animationDelay: index * 0.05 + "s" }} />;
      })}
    </div>
  );
}
