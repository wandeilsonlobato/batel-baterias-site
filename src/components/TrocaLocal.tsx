import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { linkMapa, mapaEmbutido, MENSAGENS } from "../config/empresa";
import { useSite } from "../data/site";
import { linkWhatsApp } from "../lib/whatsapp";
import { BotaoLink, BotaoWhats } from "./Botao";
import { IconeWhatsApp } from "./Icones";
import { TituloSecao } from "./Revelar";

/** Faixa curta de conversão + contato e localização. */
export function TrocaLocal() {
  const { textos: t } = useSite();
  const horarios = [t.horario1, t.horario2, t.horario3].filter(Boolean);
  const item = "flex gap-3 py-3";
  const icone = "mt-0.5 size-4 shrink-0 text-vermelho";
  return (
    <section id="contato" aria-labelledby="contato-titulo">
      {/* Conversão */}
      <div className="relative isolate overflow-hidden bg-preto-2 px-5 py-10 text-white md:px-8">
        <img src="/img/fotos/topo.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-preto-2 via-preto-2/85 to-preto-2/40" aria-hidden="true" />
        <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="titulo text-2xl">{t.chamadaTitulo}</p>
            <p className="mt-1.5 text-[15px] text-white/70">{t.chamadaTexto}</p>
          </div>
          <BotaoWhats mensagem={MENSAGENS.atendimento} className="self-start md:self-auto">Chamar no WhatsApp</BotaoWhats>
        </div>
      </div>

      {/* Localização e contato */}
      <div className="bg-gelo px-5 py-14 md:px-8 md:py-18">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div>
            <TituloSecao id="contato-titulo" titulo={t.localTitulo} />
            <ul className="mt-6 divide-y divide-black/8 border-y border-black/8 text-[15px] text-grafite">
              <li className={item}><MapPin className={icone} aria-hidden="true" />
                <address className="not-italic">{t.rua}, {t.bairro}<br />{t.cidade}/{t.uf}, CEP {t.cep}</address></li>
              <li className={item}><IconeWhatsApp className={icone} />
                <a href={linkWhatsApp(MENSAGENS.atendimento)} target="_blank" rel="noopener" className="font-semibold text-preto hover:text-vermelho">{t.whatsapp}<span className="ml-2 text-xs font-normal text-prata">WhatsApp</span></a></li>
              {t.telefone && <li className={item}><Phone className={icone} aria-hidden="true" />
                <a href={`tel:+${t.telefoneNumero}`} className="hover:text-vermelho">{t.telefone}<span className="ml-2 text-xs text-prata">Telefone</span></a></li>}
              {horarios.length > 0 && (
                <li className={item}><Clock className={icone} aria-hidden="true" />
                  <span>{horarios.map((h) => <span key={h} className="block">{h}</span>)}</span></li>
              )}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <BotaoWhats mensagem={MENSAGENS.atendimento}>Chamar no WhatsApp</BotaoWhats>
              <BotaoLink href={linkMapa(t)} externo variante="contorno-escuro">
                <Navigation className="size-4" aria-hidden="true" />Como chegar
              </BotaoLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-black/8 bg-white">
            <iframe title={`Mapa da Batel Baterias na ${t.rua}, ${t.bairro}`} src={mapaEmbutido(t)}
                    loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-64 w-full border-0 lg:h-full lg:min-h-80" />
          </div>
        </div>
      </div>
    </section>
  );
}
