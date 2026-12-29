import { Pos } from "../../features/pos";
import { getTheme } from "../cookies";

export default async function Page() {
  return <Pos theme={await getTheme()} />;
}
