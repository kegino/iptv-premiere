import { Gauge, SignalHigh, Star, Tv, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const SCOREBOARD_STATS = [
  { icon: Zap, value: "60fps Fluido", label: "Movimento real nos lances" },
  { icon: Tv, value: "35.000+ Canais", label: "Esportes, filmes e séries" },
  { icon: Gauge, value: "Baixíssimo Delay", label: "Grite gol sem spoiler" },
  { icon: SignalHigh, value: "4K + Full HD", label: "Codec H265 sem travar" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-24">
      <img
        src={heroBg}
        alt="Estádio iluminado à noite transmitido em 4K 60fps pelo IPTV Premiere"
        title="IPTV Premiere — Futebol e Esportes ao Vivo em 4K 60fps"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      {/* Deep Stadium Night Vignette */}
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(5,17,11,0.45)_0%,rgba(5,17,11,0.88)_65%,rgba(5,17,11,0.98)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#05110B]/85 via-[#05110B]/50 to-[#05110B]"
        aria-hidden="true"
      />
      {/* Subtle Floodlight Glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-[#22C55E]/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page relative flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center py-14 text-center sm:py-20">
        {/* Live Broadcast Pulse Pill */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#A3E635]/40 bg-[#0C1F15]/90 px-4 py-1.5 text-xs font-display font-bold uppercase tracking-[0.18em] text-[#A3E635] shadow-[0_0_24px_rgba(163,230,53,0.2)] backdrop-blur-md">
          <span className="relative flex size-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-80" />
            <span className="relative inline-flex size-2.5 rounded-full bg-[#22C55E]" />
          </span>
          AO VIVO • 60FPS • BAIXO DELAY
        </div>

        {/* Bold Uppercase-Inspired Sports Headline */}
        <h1 className="mt-6 max-w-5xl font-display text-4xl font-extrabold uppercase leading-[1.03] tracking-tight text-[#F2FBF5] sm:text-6xl md:text-7xl">
          IPTV Premiere:{" "}
          <span className="gradient-text">futebol ao vivo em 4K</span>{" "}
          <span className="block text-[#F2FBF5]">sem travar no clássico</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base text-[#9BB8A8] sm:text-xl leading-relaxed">
          Assista <strong className="text-[#F2FBF5]">Brasileirão, Copa do Brasil, Libertadores, estaduais e esportes internacionais</strong> em 60fps reais com baixíssimo delay — além de 35.000+ canais, filmes e séries a partir de{" "}
          <strong className="text-[#A3E635]">R$35/mês</strong>.
        </p>

        {/* Dual Conversion CTAs */}
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <WhatsAppButton
            keyword="Teste Grátis IPTV Premiere ao Vivo"
            label="Fazer Teste Grátis"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura IPTV Premiere"
            label="Assinar Agora"
            variant="lime"
            size="lg"
          />
        </div>

        {/* Social Proof */}
        <div className="mt-7 flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-[#A3E635] text-[#A3E635]" aria-hidden="true" />
            ))}
            <span className="ml-2 font-display font-bold tabular-score text-[#F2FBF5]">4,9/5</span>
          </div>
          <p className="text-sm text-[#9BB8A8]">
            Mais de <strong className="text-[#F2FBF5]">12.400 torcedores</strong> assistindo ao vivo no IPTV Premiere
          </p>
        </div>

        {/* 4-Cell Broadcast Scoreboard Stats Bar */}
        <div className="mt-12 w-full max-w-5xl scoreboard-panel rounded-2xl p-2 sm:p-3">
          <div className="grid grid-cols-2 divide-y divide-[#A3E635]/15 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {SCOREBOARD_STATS.map(({ icon: Icon, value, label }) => (
              <div
                key={value}
                className="flex flex-col items-center justify-center gap-1 px-4 py-4 text-center"
              >
                <div className="flex items-center gap-2 text-[#A3E635]">
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="font-display text-base font-extrabold uppercase tracking-tight text-[#F2FBF5] sm:text-lg tabular-score">
                    {value}
                  </span>
                </div>
                <span className="text-xs text-[#9BB8A8]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
