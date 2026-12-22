import { useState, type ImgHTMLAttributes, type ReactNode } from "react";

/** Imagem que troca para a reserva se o link da planilha estiver quebrado. */
export function Foto({ src, reserva, senao = null, ...resto }:
  Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src?: string | null; reserva?: string; senao?: ReactNode }) {
  const [falhou, setFalhou] = useState<string[]>([]);
  const usar = [src, reserva].find((s): s is string => !!s && !falhou.includes(s));
  return usar ? <img key={usar} src={usar} {...resto} onError={() => setFalhou((f) => [...f, usar])} /> : <>{senao}</>;
}
