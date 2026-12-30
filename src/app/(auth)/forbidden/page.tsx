import { Forbidden } from "../../../features/auth";
import { getUser } from "../../../features/auth/getUser";

export default async function Page() {
  return <Forbidden user={await getUser()} />;
}
