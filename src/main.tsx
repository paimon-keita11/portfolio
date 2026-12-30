import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-jp";

import App from "./App";
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
