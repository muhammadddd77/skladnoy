import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router";
import { queryKeys } from "../../shared/api/queryKeys";
import { getErrorText } from "../../shared/lib/errors";
import { showMoney } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { approveReturn, getReturns, rejectReturn } from "../returns";

export default function NewReturns() {
  const queryClient = useQueryClient();
  const { data, error, isPending, refetch } = useQuery({ queryKey: [queryKeys.returns, "PENDING"], queryFn: () => getReturns("PENDING") });

  function updateData() {
    queryClient.invalidateQueries({ queryKey: [queryKeys.returns] });
    queryClient.invalidateQueries({ queryKey: [queryKeys.dashboard] });
    queryClient.invalidateQueries({ queryKey: [queryKeys.products] });
    queryClient.invalidateQueries({ queryKey: [queryKeys.movements] });
    queryClient.invalidateQueries({ queryKey: [queryKeys.shops] });
  }

  const approve = useMutation({ mutationFn: approveReturn, onSettled: updateData });
  const reject = useMutation({ mutationFn: rejectReturn, onSettled: updateData });
  const isSending = approve.isPending || reject.isPending;
  const sendError = approve.error || reject.error;

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Возвраты ждут решения</h2>
        <Link to="/returns" className="link">Все возвраты</Link>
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
