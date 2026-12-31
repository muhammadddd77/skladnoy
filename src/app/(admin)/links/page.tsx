import { Links } from "../../../features/links";

type Props = { searchParams: Promise<{ new?: string; wholesaler?: string }> };

export default async function Page({ searchParams }: Props) {
  const { new: isNew, wholesaler } = await searchParams;
  return <Links isNew={Boolean(isNew)} forWhom={wholesaler || ""} />;
}
