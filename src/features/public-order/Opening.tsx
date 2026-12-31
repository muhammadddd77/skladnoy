import Boxes from "../../shared/ui/Boxes";

const leave = "opacity-0 transition-opacity delay-2300 duration-700 starting:opacity-100 motion-reduce:hidden";

export default function Opening() {
  return (
    <div className={"pointer-events-none fixed inset-0 z-10 overflow-hidden bg-[#0b1015] " + leave} aria-hidden="true">
      <div className="hall-stage hall-pallet !right-[min(0px,calc(50vw-75svh))] !w-[max(100%,250svh)] [animation-duration:3s] [&_i]:[animation-duration:0.9s]"><Boxes place="pallet" count={16} /></div>
      <div className="absolute inset-0 bg-linear-to-b from-[#070a0ecc] to-transparent to-50%" />
      <p className="absolute inset-x-6 top-[12vh] text-center font-title text-[clamp(26px,4vw,52px)] leading-tight text-[#fff3e6]">Собираем ваш прайс</p>
    </div>
  );
}
