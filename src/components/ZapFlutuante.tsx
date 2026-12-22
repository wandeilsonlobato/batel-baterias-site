import { MENSAGENS } from "../config/empresa";
import { linkWhatsApp } from "../lib/whatsapp";
import { IconeWhatsApp } from "./Icones";

export function ZapFlutuante() {
  return (
    <a href={linkWhatsApp(MENSAGENS.principal)} target="_blank" rel="noopener" aria-label="Chamar a Baterias Batel no WhatsApp"
       className="pulso-zap fixed right-4 bottom-4 z-50 isolate grid size-15 place-items-center rounded-full bg-[#1FA855] text-white shadow-[0_10px_30px_-6px_rgb(0_0_0/.45)] transition-transform hover:scale-110 md:right-6 md:bottom-6">
      <IconeWhatsApp className="size-8" />
    </a>
  );
}
