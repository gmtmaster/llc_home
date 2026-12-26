import { HomeRoute } from "./HomeRoute";
import Editorial from "./Editorial";
import { getRoute } from "./routes";

export default function App({ path }: { path: string }) {
  const { kind, page } = getRoute(path);
  return kind === "home" ? <HomeRoute /> : <Editorial kind={kind} page={page} />;
}
