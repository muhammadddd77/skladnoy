import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { getData } from "../../shared/api/getData";
import { queryKeys } from "../../shared/api/queryKeys";
import { getErrorText } from "../../shared/lib/errors";
import { showMoney } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { approveReturn, getReturns, rejectReturn } from "../returns";

export default function NewReturns() {
  const queryClient = useQueryClient();
  const { data, error, isPending, refetch } = useQuery({ queryKey: [queryKeys.returns, "PENDING"], queryFn: () => getData(getReturns("PENDING")) });

  function updateData() {
    queryClient.invalidateQueries();
  }

  const approve = useMutation({ mutationFn: (id: string) => getData(approveReturn(id)), onSettled: updateData });
  const reject = useMutation({ mutationFn: (id: string) => getData(rejectReturn(id)), onSettled: updateData });
  const isSending = approve.isPending || reject.isPending;
  const sendError = approve.error || reject.error;

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Возвраты ждут решения</h2>
        <Link href="/returns" className="link">Все возвраты</Link>
      </div>

      {isPending && <Loading />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {sendError && <p role="alert" className="mb-3 text-error">{getErrorText(sendError)}</p>}
      {data?.length === 0 && <p className="text-gray">Возвратов нет</p>}

      {data?.slice(0, 5).map((item) => (
        <div key={item.id} className="row">
          <div className="row-name">
            <p>{item.product.name} × {item.quantity}</p>
            <p className="text-sm text-gray">{item.cashier.name}: {item.reason}</p>
          </div>
          <p className="row-money">{showMoney(item.sum)}</p>
          <button onClick={() => reject.mutate(item.id)} disabled={isSending} className="button-dark">Отказать</button>
          <Button onClick={() => approve.mutate(item.id)} disabled={isSending}>Разрешить</Button>
        </div>
      ))}
    </section>
  );
}
