import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { atualizarSite } from "./data/site";

void atualizarSite();
// Voltou para a aba do site (ex.: depois de mexer na planilha): busca a versão nova sem recarregar.
document.addEventListener("visibilitychange", () => { if (!document.hidden) void atualizarSite(); });

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
