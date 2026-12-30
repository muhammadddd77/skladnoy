import { ProductPage } from "../../../../features/products";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ pages?: string }>;
};

export default async function Page({ params, searchParams }: Props) {
  const { id } = await params;
  const { pages } = await searchParams;

  return <ProductPage id={id} pages={Number(pages) || 1} />;
}
