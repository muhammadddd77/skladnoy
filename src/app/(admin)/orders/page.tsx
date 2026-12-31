import { Orders } from "../../../features/orders";

type Props = { searchParams: Promise<{ status?: string; search?: string; pages?: string }> };

export default async function Page({ searchParams }: Props) {
  const { status, search, pages } = await searchParams;
  return <Orders status={status || ""} search={search || ""} pages={Number(pages) || 1} />;
}
