import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { MENSAGENS } from "../config/empresa";
import { BotaoWhats } from "./Botao";

const LINKS = [
  { href: "#inicio", rotulo: "Início" },
  { href: "#produtos", rotulo: "Produtos" },
  { href: "#sobre", rotulo: "Sobre a Empresa" },
  { href: "#diferenciais", rotulo: "Diferenciais" },
  { href: "#contato", rotulo: "Contato" },
];

export function Cabecalho() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState("#inicio");

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    // marca no menu a seção que está na tela
    const obs = new IntersectionObserver((es) => {
      es.forEach((e) => e.isIntersecting && setAtivo(`#${e.target.id}`));
    }, { rootMargin: "-45% 0px -50% 0px" });
    LINKS.forEach((l) => { const el = document.querySelector(l.href); if (el) obs.observe(el); });
    return () => { window.removeEventListener("scroll", aoRolar); obs.disconnect(); };
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [aberto]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-300 ${
      rolou || aberto ? "bg-preto/92 py-2 shadow-[0_8px_30px_-12px_rgb(0_0_0/.8)] backdrop-blur-md" : "bg-gradient-to-b from-black/70 to-transparent py-4"}`}>
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 md:px-8">
        <a href="#inicio" className="shrink-0" aria-label="Baterias Batel, voltar ao início">
          <img src="/img/logo-clara.webp" alt="Batel Baterias" width={480} height={208}
               className={`w-auto transition-[height] duration-300 ${rolou ? "h-10 md:h-11" : "h-11 md:h-14"}`} />
        </a>
        <nav aria-label="Principal" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={ativo === l.href ? "true" : undefined}
                   className="relative block px-3 py-2 text-sm font-semibold text-white/80 transition-colors hover:text-white aria-[current]:text-white after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded after:bg-vermelho after:transition-transform hover:after:scale-x-100 aria-[current]:after:scale-x-100">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <BotaoWhats mensagem={MENSAGENS.principal} className="min-h-11! rounded-full! px-5! text-sm! max-sm:hidden">
          Solicitar Orçamento
        </BotaoWhats>
        <button type="button" onClick={() => setAberto((v) => !v)} aria-expanded={aberto} aria-controls="menu-celular"
                aria-label={aberto ? "Fechar menu" : "Abrir menu"}
                className="ml-auto inline-flex size-12 items-center justify-center rounded-lg text-white hover:bg-white/10 sm:ml-0 lg:hidden">
          {aberto ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>
      <div id="menu-celular" hidden={!aberto} className="lg:hidden">
        <nav aria-label="Menu do celular" className="mx-auto max-w-7xl px-5 pt-3 pb-6">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setAberto(false)} className="flex items-center justify-between py-4 font-titulo text-lg font-bold text-white">
                  {l.rotulo}<span className="h-0.5 w-5 bg-vermelho" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <BotaoWhats mensagem={MENSAGENS.principal} className="mt-6 w-full">Solicitar Orçamento</BotaoWhats>
        </nav>
      </div>
    </header>
  );
}
