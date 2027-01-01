import { PosReturns } from "../../../features/returns";
import { взятьСегодня } from "../../../shared/lib/format";

type Props = {
  searchParams: Promise<{ date?: string }>;
};

export default async function Page({ searchParams }: Props) {
  const { date } = await searchParams;

  return <PosReturns date={date || взятьСегодня()} />;
}
