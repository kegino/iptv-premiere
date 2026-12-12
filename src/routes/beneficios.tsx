import { createFileRoute } from "@tanstack/react-router";
import {
  Film,
  Gauge,
  Globe,
  Headphones,
  MonitorPlay,
  Radio,
  ShieldCheck,
  Trophy,
  Tv,
  Zap,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do IPTV Premiere — 60fps, baixo delay e 4K sem travar";
const DESCRIPTION =
  "Descubra os diferenciais do IPTV Premiere: jogos ao vivo em 60fps com baixíssimo delay, 35.000+ canais, filmes, séries, servidores H265 e suporte humano no WhatsApp.";

const BENEFITS = [
  {
    icon: Gauge,
    t: "Baixíssimo delay nos gols",
    d: "Rotas nacionais otimizadas e segmentos curtos de transmissão para você comemorar cada lance sem atraso irritante.",
  },
  {
    icon: Zap,
    t: "Fluidez real em 60fps",
    d: "Canais esportivos dedicados a 60 quadros por segundo, eliminando borrões na bola e trazendo nitidez de estádio.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade nacional e internacional atualizada diariamente com opções em 4K, Full HD, HD e SD para qualquer velocidade de rede.",
  },
  {
    icon: Trophy,
    t: "Cobertura esportiva completa",
    d: "Brasileirão Séries A e B, Copa do Brasil, Libertadores, estaduais, Champions, UFC, Fórmula 1, NBA, NFL e tênis.",
  },
  {
    icon: Film,
    t: "Filmes e séries sob demanda",
    d: "Milhares de títulos atualizados semanalmente com áudio dublado, legendado, infantis e categoria Adulto (+18).",
  },
  {
    icon: Radio,
    t: "Servidores H265 redundantes",
    d: "Sinal reserva em múltiplos data centers preparado para domingos de clássicos, finais e rodadas simultâneas.",
  },
  {
    icon: MonitorPlay,
    t: "Compatibilidade universal",
    d: "Assista na Smart TV (Samsung, LG, Roku, Android TV), Fire Stick, TV Box, Android, iPhone, computador e MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Suporte completo aos principais protocolos e aplicativos do mercado como TiviMate, XCIPTV, Smarters e SmartOne.",
  },
  {
    icon: Headphones,
    t: "Suporte humano todos os dias",
    d: "Especialistas reais no WhatsApp inclusive durante os jogos de fim de semana para configurar, orientar e renovar.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Benefícios IPTV Premiere"
          title={
            <>
              Engenharia de transmissão feita para <span className="gradient-text">dia de jogo</span>
            </>
          }
          description="Mais do que quantidade de canais: estabilidade comprovada em clássicos, 60fps reais e atendimento ágil no WhatsApp."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="stadium-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A3E635]/50"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-[#22C55E]/15 text-[#A3E635]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-extrabold text-[#F2FBF5]">{t}</h2>
              <p className="mt-2 text-sm text-[#9BB8A8] leading-relaxed">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 relative overflow-hidden rounded-3xl border border-[#A3E635]/40 bg-gradient-to-br from-[#0F3D22] via-[#0C1F15] to-[#132F0E] p-8 sm:p-12 text-center">
          <ShieldCheck className="mx-auto size-9 text-[#A3E635]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#F2FBF5]">
            Comprove os 60fps e o baixo delay na sua tela
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#D7EDE0]">
            Solicite agora seu teste grátis sem cartão de crédito e assista aos canais esportivos antes de escolher seu plano.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios IPTV Premiere"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV Premiere"
              label="Assinar Agora"
              variant="lime"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
