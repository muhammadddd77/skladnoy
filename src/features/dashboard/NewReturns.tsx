import Link from "next/link";
import ErrorBox from "../../shared/ui/ErrorBox";
import { взятьВозвраты } from "../returns";
import ReturnList from "./ReturnList";

export default async function NewReturns() {
  const { data, error } = await взятьВозвраты("PENDING");

  if (data?.length === 0) return null;

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Возвраты ждут решения</h2>
        <Link href="/returns" className="link">Все возвраты</Link>
      </div>

      {data ? <ReturnList returns={data.slice(0, 5)} /> : <ErrorBox text={error} />}
    </section>
  );
}
