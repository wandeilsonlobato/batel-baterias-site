import { useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import { linkMapa, LINK_AVALIACOES, MENSAGENS } from "../config/empresa";
import { useSite } from "../data/site";
import { linkWhatsApp } from "../lib/whatsapp";
import { IconeGoogle, IconeInstagram, IconeWhatsApp } from "./Icones";

const NAV = [
  { href: "#inicio", rotulo: "Início" }, { href: "#produtos", rotulo: "Produtos" },
  { href: "#sobre", rotulo: "Sobre a Empresa" }, { href: "#diferenciais", rotulo: "Diferenciais" },
  { href: "#contato", rotulo: "Contato" },
];
const icone = "grid size-9 place-items-center rounded-md bg-white/8 text-white transition-colors hover:bg-vermelho";

export function Rodape() {
  const dlg = useRef<HTMLDialogElement>(null);
  const { textos: t } = useSite();
  return (
    <footer className="border-t border-white/8 bg-preto-2 px-5 pt-12 pb-24 text-[13px] text-white/60 md:px-8 md:pb-8">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.4fr_0.8fr_1.2fr_0.8fr]">
        <img src="/img/logo-clara.webp" alt="Batel Baterias" width={480} height={208} loading="lazy" className="h-11 w-auto" />
        <p className="max-w-xs leading-relaxed">{t.rodapeTexto}</p>
        <nav aria-label="Rodapé">
          <h2 className="font-titulo text-sm font-bold text-white">Links</h2>
          <ul className="mt-3 grid gap-1.5">{NAV.map((l) => <li key={l.href}><a href={l.href} className="hover:text-white">{l.rotulo}</a></li>)}</ul>
        </nav>
        <div>
          <h2 className="font-titulo text-sm font-bold text-white">Contato</h2>
          <ul className="mt-3 grid gap-2.5">
            <li><a href={linkWhatsApp(MENSAGENS.atendimento)} target="_blank" rel="noopener" className="flex gap-2 hover:text-white"><IconeWhatsApp className="size-4 shrink-0" />{t.whatsapp}</a></li>
            {t.telefone && <li><a href={`tel:+${t.telefoneNumero}`} className="flex gap-2 hover:text-white"><Phone className="size-4 shrink-0" aria-hidden="true" />{t.telefone}</a></li>}
            <li><a href={linkMapa(t)} target="_blank" rel="noopener" className="flex gap-2 hover:text-white"><MapPin className="size-4 shrink-0" aria-hidden="true" /><span>{t.rua}<br />{t.bairro} – {t.cidade}/{t.uf}</span></a></li>
          </ul>
        </div>
        <div>
          <h2 className="font-titulo text-sm font-bold text-white">Siga-nos</h2>
          <div className="mt-3 flex gap-2">
            <a href={LINK_AVALIACOES} target="_blank" rel="noopener" aria-label="Batel Baterias no Google" className={icone}><IconeGoogle className="size-5" /></a>
            {t.instagram && <a href={`https://www.instagram.com/${t.instagram}/`} target="_blank" rel="noopener" aria-label="Instagram da Batel Baterias" className={icone}><IconeInstagram /></a>}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-white/8 pt-6 text-xs md:flex-row md:justify-between md:pr-20 2xl:pr-0">
        <p>© {new Date().getFullYear()} Batel Baterias. Todos os direitos reservados.</p>
        <a href="https://lorestech.com.br" target="_blank" rel="noopener" className="w-fit hover:text-white hover:underline underline-offset-4 max-md:order-last">Site por lores tech</a>
        <button type="button" onClick={() => dlg.current?.showModal()} className="text-left hover:text-white hover:underline underline-offset-4">Política de Privacidade</button>
      </div>

      <dialog ref={dlg} aria-labelledby="priv-titulo" onClick={(ev) => ev.target === dlg.current && dlg.current?.close()}
              className="m-auto max-h-[85dvh] w-[min(640px,calc(100vw-32px))] rounded-2xl p-0 text-preto backdrop:bg-black/75">
        <div className="p-7 md:p-9">
          <h2 id="priv-titulo" className="titulo text-xl">Política de privacidade</h2>
          <div className="mt-5 grid gap-4 leading-relaxed text-grafite/80">
            <p>Este site não tem cadastro e não guarda seus dados pessoais. Os dados do veículo que você escreve na busca servem só para montar a mensagem do WhatsApp.</p>
            <p>Ao tocar em um botão de WhatsApp, você é levado ao aplicativo do WhatsApp com uma mensagem pronta. A conversa segue as regras de privacidade do próprio WhatsApp e só é enviada se você tocar em enviar.</p>
            <p>O mapa da seção de localização é fornecido pelo Google Maps, que pode usar cookies conforme a política do Google.</p>
            <p>Dúvidas sobre seus dados: {t.email}.</p>
          </div>
          <button type="button" onClick={() => dlg.current?.close()} className="mt-7 min-h-11 rounded-md bg-vermelho px-6 text-sm font-semibold text-white hover:bg-vermelho-2">Fechar</button>
        </div>
      </dialog>
    </footer>
  );
}
