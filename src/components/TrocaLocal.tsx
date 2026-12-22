import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { EMPRESA, MENSAGENS } from "../config/empresa";
import { linkWhatsApp } from "../lib/whatsapp";
import { BotaoLink, BotaoWhats } from "./Botao";
import { IconeWhatsApp } from "./Icones";
import { Revelar } from "./Revelar";

/** "Precisa trocar a bateria?" (escuro) ao lado de "Estamos em Vila Perus" (claro), como na referência. */
export function TrocaLocal() {
  const e = EMPRESA.endereco;
  return (
    <section id="contato" aria-label="Fale com a Batel e visite a loja" className="grid lg:grid-cols-[1.15fr_1fr]">
      {/* Conversão */}
      <div className="relative isolate overflow-hidden bg-preto px-5 py-20 text-white md:px-12 md:py-24">
        <img src="/img/fotos/topo.webp" alt="" loading="lazy" decoding="async"
             className="absolute inset-0 -z-20 size-full object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-preto/30 via-preto/85 to-preto" aria-hidden="true" />
        <div className="absolute top-0 right-0 -z-10 h-full w-28 skew-x-[-14deg] translate-x-14 bg-vermelho max-lg:hidden" aria-hidden="true" />
        <Revelar className="ml-auto max-w-md lg:mr-16">
          <h2 className="titulo text-[clamp(2rem,1.2rem+2.6vw,3rem)]">Precisa trocar<br />a bateria?</h2>
          <p className="mt-4 text-lg text-white/80">Fale diretamente com a Baterias Batel e encontre a solução ideal para seu veículo.</p>
          <BotaoWhats mensagem={MENSAGENS.atendimento} className="mt-8 min-h-13! rounded-full! px-7! text-base!">Chamar no WhatsApp</BotaoWhats>
        </Revelar>
      </div>

      {/* Localização */}
      <div className="bg-gelo px-5 py-20 md:px-12 md:py-24">
        <Revelar className="max-w-xl">
          <h2 className="titulo text-[clamp(1.6rem,1rem+2vw,2.4rem)]">Estamos em <span className="text-vermelho">Vila Perus.</span><br />Venha nos conhecer!</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_200px]">
            <ul className="grid content-start gap-4 text-grafite">
              <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-vermelho" aria-hidden="true" />
                <address className="not-italic">{e.rua}<br />{e.bairro} – {e.cidade}/{e.uf}<br />CEP {e.cep}</address></li>
              <li className="flex gap-3"><IconeWhatsApp className="mt-0.5 size-5 shrink-0 text-vermelho" />
                <a href={linkWhatsApp(MENSAGENS.atendimento)} target="_blank" rel="noopener" className="font-semibold hover:text-vermelho">{EMPRESA.whatsappTexto}</a></li>
              <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-vermelho" aria-hidden="true" />
                <a href={`tel:+${EMPRESA.telefone}`} className="font-semibold hover:text-vermelho">{EMPRESA.telefoneTexto}</a></li>
              {EMPRESA.horario.length > 0 && (
                <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-vermelho" aria-hidden="true" />
                  <span>{EMPRESA.horario.map((h) => <span key={h.dias} className="block">{h.dias}: {h.horas}</span>)}</span></li>
              )}
            </ul>
            <div className="overflow-hidden rounded-xl bg-white shadow-md">
              <iframe title="Mapa da Baterias Batel na Rua Mogeiro, 407, Vila Perus" src={EMPRESA.links.mapaEmbed}
                      loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-56 w-full border-0 sm:h-full sm:min-h-52" />
            </div>
          </div>
          <BotaoLink href={EMPRESA.links.mapa} externo variante="vermelho" className="mt-8 rounded-full!">
            <Navigation className="size-4" aria-hidden="true" />Como chegar
          </BotaoLink>
        </Revelar>
      </div>
    </section>
  );
}
