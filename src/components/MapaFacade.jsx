"use client";

import { useState } from "react";

/**
 * Mapa do Google só quando a pessoa pede.
 *
 * O embed do Google Maps baixa perto de 1 MB de script e grava cookies do
 * Google antes de qualquer consentimento — o que contradiz o banner de
 * cookies do site. Aqui fica uma fachada leve no lugar, e o iframe só entra
 * depois do toque em "Ver mapa aqui". "Abrir no Google Maps" leva direto ao
 * app, que é o que a maioria quer no celular.
 *
 * @param {{ src: string, titulo: string, endereco: string, mapsHref: string,
 *           tema?: "claro" | "escuro", className?: string }} props
 */
export default function MapaFacade({
  src,
  titulo,
  endereco,
  mapsHref,
  tema = "claro",
  className = "",
}) {
  const [carregado, setCarregado] = useState(false);
  const escuro = tema === "escuro";

  if (carregado) {
    return (
      <iframe
        src={src}
        title={titulo}
        className={`absolute inset-0 h-full w-full border-0 ${className}`}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center ${
        escuro ? "bg-[#14181c] text-[#eceef1]" : "bg-slate-100 text-slate-900"
      }`}
      style={{
        // Quadrícula de mapa desenhada em CSS: zero requisição.
        backgroundImage: `linear-gradient(${escuro ? "rgba(255,255,255,.05)" : "rgba(15,23,42,.06)"} 1px, transparent 1px), linear-gradient(90deg, ${escuro ? "rgba(255,255,255,.05)" : "rgba(15,23,42,.06)"} 1px, transparent 1px)`,
        backgroundSize: "36px 36px",
      }}
    >
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
          fill="currentColor"
          opacity=".9"
        />
        <circle cx="12" cy="10" r="2.6" fill={escuro ? "#14181c" : "#f1f5f9"} />
      </svg>
      <p className="max-w-[28ch] text-base font-semibold leading-snug">{endereco}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`rounded-full px-5 py-3 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-85 ${
            escuro ? "bg-[#eceef1] text-[#0e1114]" : "bg-slate-900 text-white"
          }`}
        >
          Abrir no Google Maps
        </a>
        <button
          type="button"
          onClick={() => setCarregado(true)}
          className={`rounded-full border px-5 py-3 text-xs font-bold uppercase tracking-widest transition-colors ${
            escuro
              ? "border-white/25 hover:border-white/60"
              : "border-slate-300 hover:border-slate-900"
          }`}
        >
          Ver mapa aqui
        </button>
      </div>
    </div>
  );
}
