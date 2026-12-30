import { Pos } from "../../features/pos";
import { getTheme } from "../../features/theme/getTheme";

export default async function Page() {
  return <Pos theme={await getTheme()} />;
}
