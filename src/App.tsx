import { Cabecalho } from "./components/Cabecalho";
import { Topo } from "./components/Topo";
import { Produtos } from "./components/Produtos";
import { PorQue } from "./components/PorQue";
import { Sobre } from "./components/Sobre";
import { TrocaLocal } from "./components/TrocaLocal";
import { Perguntas } from "./components/Perguntas";
import { Rodape } from "./components/Rodape";
import { ZapFlutuante } from "./components/ZapFlutuante";

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-vermelho focus:px-4 focus:py-2 focus:font-semibold focus:text-white">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Topo />
        <Produtos />
        <PorQue />
        <Sobre />
        <TrocaLocal />
        <Perguntas />
      </main>
      <Rodape />
      <ZapFlutuante />
    </>
  );
}
