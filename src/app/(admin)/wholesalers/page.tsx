import { Wholesalers } from "../../../features/wholesalers";

type Props = { searchParams: Promise<{ search?: string }> };

export default async function Page({ searchParams }: Props) {
  const { search } = await searchParams;
  return <Wholesalers search={search || ""} />;
}
