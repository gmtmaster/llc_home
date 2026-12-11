import { renderToString } from "react-dom/server";
import App from "./App";

export { brand, origin, routes } from "./routes";

export function render(path: string) {
  return renderToString(<App path={path} />);
}
