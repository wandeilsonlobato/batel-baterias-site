import { MENSAGENS } from "../config/empresa";
import { linkWhatsApp } from "../lib/whatsapp";
import { IconeWhatsApp } from "./Icones";

export function ZapFlutuante() {
  return (
    <a href={linkWhatsApp(MENSAGENS.principal)} target="_blank" rel="noopener" aria-label="Chamar a Baterias Batel no WhatsApp"
       className="fixed right-4 bottom-4 z-50 grid size-13 place-items-center rounded-full bg-[#1FA855] text-white shadow-[0_6px_18px_-6px_rgb(0_0_0/.5)] transition-colors hover:bg-[#178C46] md:right-6 md:bottom-6">
      <IconeWhatsApp className="size-6" />
    </a>
  );
}
