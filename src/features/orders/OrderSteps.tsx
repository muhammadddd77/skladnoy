import type { OrderStatus } from "../../shared/api/types";

const steps = [
  { status: "NEW", text: "Новый" },
  { status: "SHIPPED", text: "Отправлен" },
  { status: "COMPLETED", text: "Завершён" },
];

export default function OrderSteps({ status }: { status: OrderStatus }) {
  const now = steps.findIndex((step) => step.status === status);

  return (
    <ol className="grid max-w-md grid-cols-3 gap-1 text-sm font-medium">
      {steps.map((step, index) => (
        <li key={step.status} aria-current={index === now && "step"} className={"border-t-4 pt-2 " + (index <= now ? "border-shops" : "border-off text-gray")}>{step.text}</li>
      ))}
    </ol>
  );
}
