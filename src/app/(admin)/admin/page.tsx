import { Admin } from "../../../features/admin";
import { взятьЧеловека } from "../../../features/auth/getUser";

export default async function Page() {
  return <Admin user={await взятьЧеловека()} />;
}
