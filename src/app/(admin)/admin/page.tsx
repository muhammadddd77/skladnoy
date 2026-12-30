import { Admin } from "../../../features/admin";
import { getUser } from "../../../features/auth/getUser";

export default async function Page() {
  return <Admin user={await getUser()} />;
}
