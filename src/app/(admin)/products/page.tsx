import { Products } from "../../../features/products";

type Props = { searchParams: Promise<{ search?: string; pages?: string; new?: string }> };

export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  return <Products search={params.search || ""} pages={Number(params.pages) || 1} newId={params.new || ""} />;
}
