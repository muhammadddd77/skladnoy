import { Dashboard } from "../../features/dashboard";
import { взятьЭтотМесяц } from "../../shared/lib/format";

type Props = { searchParams: Promise<{ month?: string }> };

export default async function Page({ searchParams }: Props) {
  const { month } = await searchParams;
  return <Dashboard month={month || взятьЭтотМесяц()} />;
}
