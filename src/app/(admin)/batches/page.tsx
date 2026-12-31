import { Batches } from "../../../features/batches";

type Props = { searchParams: Promise<{ product?: string; from?: string; to?: string; all?: string; pages?: string }> };

export default async function Page({ searchParams }: Props) {
  const { product, from, to, all, pages } = await searchParams;
  return <Batches product={product || ""} from={from || ""} to={to || ""} all={Boolean(all)} pages={Number(pages) || 1} />;
}
