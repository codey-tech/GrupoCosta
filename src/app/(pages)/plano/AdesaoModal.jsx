"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useLenis } from "@/app/components/LenisProvider";
import { whatsappLink } from "@/lib/whatsapp";
import { TAXA_ADESAO } from "./content";

/**
 * Adesão pelo WhatsApp.
 *
 * Substitui o CheckoutModal, que pedia CPF, nome dos pais e endereço de todo
 * mundo e gravava no Supabase para um painel que quase ninguém abria. Agora
 * a pessoa diz o mínimo — nome, cidade, quantos dependentes — e a conversa de
 * adesão continua no WhatsApp da central, que já pede os documentos lá.
 *
 * Por que não mandar CPF pela mensagem: o texto vai no link do wa.me, e link
 * fica no histórico do navegador e em qualquer extensão que leia URLs.
 *
 * Recebe o plano no formato do content.js (`nome`, `preco`, `dependentes`).
 * `dependentesIniciais` vem do "Monte sua família", quando a pessoa chega
 * por lá; o pai remonta o modal (key) a cada abertura para zerar o resto.
 */
export default function AdesaoModal({
  plano,
  aberto,
  aoFechar,
  dependentesIniciais = 0,
}) {
  const lenisRef = useLenis();
  const primeiroCampo = useRef(null);
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [dependentes, setDependentes] = useState(dependentesIniciais);

  // Trava a rolagem da página (Lenis e nativa) enquanto o modal está aberto,
  // e devolve o foco ao fechar com Esc.
  useEffect(() => {
    if (!aberto) return;
    const html = document.documentElement;
    const antes = html.style.overflow;
    html.style.overflow = "hidden";
    const lenis = lenisRef?.current;
    lenis?.stop();
    const aoTeclar = (e) => e.key === "Escape" && aoFechar();
    window.addEventListener("keydown", aoTeclar);
    const t = setTimeout(() => primeiroCampo.current?.focus(), 60);
    return () => {
      html.style.overflow = antes;
      lenis?.start();
      window.removeEventListener("keydown", aoTeclar);
      clearTimeout(t);
    };
  }, [aberto, aoFechar, lenisRef]);

  if (!aberto || !plano) return null;

  const max = plano.dependentes ?? 0;
  const qtd = Math.min(dependentes, max);
  const linhas = [
    `Olá! Vim pelo site e quero aderir ao Plano Costa ${plano.nome} (R$ ${plano.preco}/mês).`,
    "",
  ];
  if (nome.trim()) linhas.push(`Titular: ${nome.trim()}`);
  if (cidade.trim()) linhas.push(`Cidade: ${cidade.trim()}`);
  linhas.push(
    qtd === 0 ? "Dependentes: nenhum por enquanto" : `Dependentes: ${qtd}`,
  );
  const mensagem = linhas.join("\n");
  const href = whatsappLink(mensagem);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adesao-titulo"
    >
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        onClick={aoFechar}
      />

      <div className="relative flex max-h-[94svh] w-full max-w-3xl flex-col overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem] md:flex-row">
        {/* Resumo do plano */}
        <div className="relative shrink-0 bg-slate-950 p-6 text-white md:w-[42%] md:p-9">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-600/25 via-transparent to-transparent" />
          <div className="relative">
            <p className="text-[10px] font-black uppercase tracking-widest text-purple-300">
              Plano escolhido
            </p>
            <h3
              id="adesao-titulo"
              className="mt-2 text-3xl font-black tracking-tighter md:text-4xl"
            >
              {plano.nome}
            </h3>
            <p className="mt-5 flex items-baseline gap-1">
              <span className="text-sm text-slate-400">R$</span>
              <span className="text-4xl font-black tracking-tight">
                {plano.preco}
              </span>
              <span className="text-sm text-slate-400">/mês</span>
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {TAXA_ADESAO.valor} de {TAXA_ADESAO.detalhe}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-slate-300">
              Até {max} {max === 1 ? "dependente" : "dependentes"} neste plano.
            </p>
          </div>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar"
            className="absolute right-4 top-4 rounded-full p-2 text-white/60 transition-colors hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Dados mínimos + prévia */}
        <form
          className="flex flex-1 flex-col gap-5 p-6 md:p-9"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(href, "_blank", "noopener");
          }}
        >
          <label className="grid gap-1.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Nome do titular
            </span>
            <input
              ref={primeiroCampo}
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              autoComplete="name"
              maxLength={80}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none transition-colors focus:border-purple-600 focus:bg-white"
            />
          </label>
          <label className="grid gap-1.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Cidade
            </span>
            <input
              type="text"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              autoComplete="address-level2"
              maxLength={60}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none transition-colors focus:border-purple-600 focus:bg-white"
            />
          </label>
          <div className="grid gap-1.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Dependentes
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDependentes((d) => Math.max(0, d - 1))}
                disabled={qtd === 0}
                aria-label="Menos um dependente"
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 transition-colors hover:border-purple-600 disabled:opacity-40"
              >
                <Minus size={16} />
              </button>
              <span
                className="w-10 text-center text-2xl font-black tabular-nums"
                aria-live="polite"
              >
                {qtd}
              </span>
              <button
                type="button"
                onClick={() => setDependentes((d) => Math.min(max, d + 1))}
                disabled={qtd >= max}
                aria-label="Mais um dependente"
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 transition-colors hover:border-purple-600 disabled:opacity-40"
              >
                <Plus size={16} />
              </button>
              <span className="text-xs text-slate-400">de até {max}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#e9efe6] p-4">
            <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-slate-500">
              Mensagem que vai para o WhatsApp
            </p>
            <p className="whitespace-pre-line rounded-xl rounded-br-sm bg-[#dcf5c6] px-3.5 py-3 text-sm leading-relaxed text-[#1f2a17]">
              {mensagem}
            </p>
          </div>

          <button
            type="submit"
            className="mt-1 rounded-full bg-purple-600 px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-colors hover:bg-purple-700"
          >
            Continuar no WhatsApp
          </button>
          <p className="text-center text-[11px] leading-relaxed text-slate-400">
            Esta mensagem só abre a conversa: o restante da adesão você combina
            com a central por lá. Nada é enviado antes de você tocar em enviar
            no WhatsApp.{" "}
            <Link href="/politica-de-privacidade" className="underline">
              Política de privacidade
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
