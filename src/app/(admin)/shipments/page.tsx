import { Shipments } from "../../../features/shipments";

type Props = { searchParams: Promise<{ type?: string; search?: string; pages?: string }> };

export default async function Page({ searchParams }: Props) {
  const { type, search, pages } = await searchParams;
  return <Shipments type={type || ""} search={search || ""} pages={Number(pages) || 1} />;
}
