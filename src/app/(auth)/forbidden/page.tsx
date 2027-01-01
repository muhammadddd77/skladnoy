import { Forbidden } from "../../../features/auth";
import { взятьЧеловека } from "../../../features/auth/getUser";

export default async function Page() {
  return <Forbidden user={await взятьЧеловека()} />;
}
