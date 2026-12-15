import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Film,
  Flame,
  Gauge,
  Headphones,
  Radio,
  ShieldCheck,
  Trophy,
  Tv,
  Zap,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "IPTV Premiere — Futebol e esportes ao vivo em 4K 60fps sem travar";
const DESCRIPTION =
  "Assista IPTV Premiere ao vivo em 4K 60fps com baixíssimo delay: Brasileirão, Copa do Brasil, esportes, 35.000+ canais, filmes e séries sem travar. Teste grátis no WhatsApp.";

const MATCHDAY_ADVANTAGES = [
  {
    icon: Gauge,
    title: "Baixíssimo delay na hora do gol",
    desc: "Rotas dedicadas no Brasil e segmentos curtos de buffer para você comemorar cada lance sem spoiler do vizinho ou das notificações.",
  },
  {
    icon: Zap,
    title: "Estável em domingo de clássico",
    desc: "Servidores H265 redundantes preparados para picos extremos de audiência em finais, derbies e rodadas simultâneas.",
  },
  {
    icon: Tv,
    title: "60fps reais em 4K e Full HD",
    desc: "Movimento limpo da bola, replays nítidos e som cristalino em Smart TVs, TV Box, Fire Stick, celular e computador.",
  },
  {
    icon: Headphones,
    title: "Suporte humano no pré-jogo",
    desc: "Atendimento de verdade no WhatsApp todos os dias — inclusive sábados, domingos e feriados — para configurar ou ajustar seu player.",
  },
];

const CHAMPIONSHIP_CARDS = [
  {
    icon: Trophy,
    badge: "Série A & B",
    title: "Futebol Nacional",
    desc: "Todas as rodadas do Brasileirão, canais Premiere dedicados, pré-jogo, pós-jogo e análises em 4K e Full HD 60fps.",
  },
  {
    icon: Flame,
    badge: "Mata-Mata",
    title: "Copas & Clássicos",
    desc: "Copa do Brasil, Libertadores, Sul-Americana, Champions League e grandes clássicos europeus com sinal redundante.",
  },
  {
    icon: Radio,
    badge: "Multi-Esportes",
    title: "Estaduais & Esportes Extras",
    desc: "Paulistão, Carioca, Mineiro, Gaúcho, além de UFC pay-per-view, Fórmula 1, NBA, NFL, tênis e vôlei ao vivo.",
  },
  {
    icon: Film,
    badge: "35.000+ Opções",
    title: "Cinema & Séries nos Intervalos",
    desc: "Catálogo sob demanda renovado toda semana com lançamentos, séries completas, infantis, dublados, legendados e Adulto (+18).",
  },
];

const KICKOFF_STEPS = [
  {
    step: "01",
    tag: "Antes do apito inicial",
    title: "Peça o teste antes do jogo",
    desc: "Clique no botão do WhatsApp e receba seu acesso de teste grátis sem cartão, pronto para validar a estabilidade na sua internet.",
  },
  {
    step: "02",
    tag: "Em menos de 5 minutos",
    title: "Instale na TV ou celular em minutos",
    desc: "Enviamos o passo a passo ilustrado para Smart TV Samsung, LG, Android TV, TV Box, Fire Stick, Android ou iPhone (M3U, HLS, MAG).",
  },
  {
    step: "03",
    tag: "Bola rolando em 60fps",
    title: "Comemore cada gol sem atraso",
    desc: "Curta todos os jogos ao vivo em 4K 60fps com baixíssimo delay e suporte humano sempre à disposição no WhatsApp.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV Premiere — Futebol e Esportes ao Vivo 4K 60fps",
          category: "Streaming IPTV Esportivo",
          brand: { "@type": "Brand", name: "IPTV Premiere" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "12410",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV Premiere ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias e tutoriais do blog IPTV Premiere",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* 2-Column Matchday Advantages + 4 Championship Coverage Cards */}
      <section className="relative py-20 sm:py-28 stadium-pitch-stripes border-t border-[#A3E635]/15">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Matchday Advantages */}
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Vantagens em Dia de Jogo"
                title={
                  <>
                    Feito para quem <span className="gradient-text">não aceita travamento</span> na hora do gol
                  </>
                }
                description="Enquanto listas genéricas congelam nos clássicos, o IPTV Premiere combina servidor H265 dedicado, 60fps nativos e CDN brasileira."
                center={false}
              />

              <div className="mt-8 space-y-4">
                {MATCHDAY_ADVANTAGES.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 rounded-xl border border-[#A3E635]/15 bg-[#0C1F15]/85 p-4 transition-colors hover:border-[#A3E635]/40"
                  >
                    <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#22C55E]/15 text-[#A3E635]">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#F2FBF5]">{title}</h3>
                      <p className="mt-1 text-sm text-[#9BB8A8] leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: 4 Championship Coverage Cards */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-4 border-b border-[#A3E635]/15 pb-4">
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#22C55E]">
                    Grade Esportiva & Entretenimento
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F2FBF5]">
                    Cobertura completa da temporada
                  </h3>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#A3E635]/30 bg-[#0C1F15] px-3 py-1 text-xs font-semibold text-[#A3E635]">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  Sinal Redundante 24h
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {CHAMPIONSHIP_CARDS.map(({ icon: Icon, badge, title, desc }) => (
                  <article
                    key={title}
                    className="stadium-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A3E635]/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="grid size-11 place-items-center rounded-xl bg-[#22C55E]/15 text-[#22C55E] transition-colors group-hover:bg-[#A3E635]/20 group-hover:text-[#A3E635]">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-md border border-[#A3E635]/25 bg-[#05110B]/70 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-[#A3E635]">
                        {badge}
                      </span>
                    </div>
                    <h4 className="mt-5 font-display text-xl font-extrabold text-[#F2FBF5]">
                      {title}
                    </h4>
                    <p className="mt-2 text-sm text-[#9BB8A8] leading-relaxed">{desc}</p>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#A3E635]/20 bg-[#0C1F15] p-5">
                <div className="flex items-center gap-3 text-sm text-[#F2FBF5]">
                  <CheckCircle2 className="size-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
                  <span>
                    Todos os planos liberam a <strong>grade completa sem taxas extras</strong> de pay-per-view.
                  </span>
                </div>
                <Link
                  to="/beneficios"
                  className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#A3E635] hover:underline"
                >
                  Ver todos os benefícios <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Deck */}
      <section id="planos" className="py-20 sm:py-28 border-t border-[#A3E635]/15 bg-[#040D08]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV Premiere"
            title={
              <>
                Escolha sua temporada com <span className="gradient-text">preço justo</span>
              </>
            }
            description="Os mesmos 35.000+ canais, jogos ao vivo em 4K 60fps, filmes e séries em todos os planos. Garanta o Anual para economizar R$140."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#A3E635] hover:underline"
            >
              Comparar detalhes completos dos planos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Kick-Off 3-Step Horizontal Cards */}
      <section className="py-20 sm:py-28 border-t border-[#A3E635]/15">
        <div className="container-page">
          <SectionHeading
            eyebrow="Escalação em 3 Passos"
            title={
              <>
                Do pedido ao <span className="gradient-text">primeiro gol</span> em minutos
              </>
            }
            description="Sem burocracia, sem fidelidade e com acompanhamento humano no WhatsApp para deixar sua tela pronta antes da rodada começar."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {KICKOFF_STEPS.map((item) => (
              <article
                key={item.step}
                className="stadium-card relative flex flex-col justify-between rounded-2xl p-7 overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-5xl font-extrabold gradient-text tabular-score leading-none">
                    {item.step}
                  </span>
                  <span className="rounded-full border border-[#A3E635]/25 bg-[#05110B]/70 px-3 py-1 text-xs font-semibold text-[#A3E635]">
                    {item.tag}
                  </span>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-xl font-extrabold text-[#F2FBF5]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#9BB8A8] leading-relaxed">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#22C55E] hover:text-[#A3E635] transition-colors"
            >
              Ver guia passo a passo completo <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Floodlight Lime/Emerald Gradient CTA Banner */}
      <section className="py-14 sm:py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-[#A3E635]/50 bg-gradient-to-br from-[#0F3D22] via-[#0B2818] to-[#1A3B0E] p-8 sm:p-14 text-center shadow-[0_24px_80px_-24px_rgba(163,230,53,0.35)]">
            <div
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#A3E635]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#22C55E]/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/40 bg-[#05110B]/70 px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#A3E635]">
                Teste Grátis Liberado Agora
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F2FBF5] sm:text-5xl">
                Não perca o próximo jogo por causa de <span className="text-[#A3E635]">sinal travado</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-[#D7EDE0] sm:text-lg">
                Teste o IPTV Premiere agora mesmo no seu aparelho, confira os 60fps e o baixo delay ao vivo e só assine depois de aprovar.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                <WhatsAppButton
                  keyword="Teste Grátis IPTV Premiere"
                  label="Solicitar Teste Grátis"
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
            </div>
          </div>
        </div>
      </section>

      {/* Latest Sports Blog Guides */}
      <section className="py-20 sm:py-24 border-t border-[#A3E635]/15">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Central do Torcedor"
              title="Guias para assistir em 4K 60fps sem travar"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#A3E635] hover:underline"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group stadium-card flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#A3E635]/50"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#061A10]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#A3E635]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F2FBF5] group-hover:text-[#A3E635] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#9BB8A8]">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-[#9BB8A8]">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 sm:py-28 border-t border-[#A3E635]/15 bg-[#040D08]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title={
              <>
                Tudo sobre latência, <span className="gradient-text">60fps e estabilidade</span>
              </>
            }
            description="Respostas diretas sobre jogos simultâneos, atraso na transmissão, aparelhos compatíveis e ativação do IPTV Premiere."
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#9BB8A8]">
              Ainda tem alguma dúvida técnica?{" "}
              <Link to="/faq" className="font-semibold text-[#A3E635] hover:underline">
                Veja o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#22C55E] hover:underline">
                chame nossa equipe no WhatsApp
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
