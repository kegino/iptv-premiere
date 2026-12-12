import { createFileRoute } from "@tanstack/react-router";
import { Clock, MessageCircle, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV Premiere — Suporte humano todos os dias no WhatsApp";
const DESCRIPTION =
  "Fale com a equipe IPTV Premiere pelo WhatsApp para solicitar teste grátis, assinar, renovar ou receber suporte técnico rápido na sua Smart TV ou celular.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV Premiere",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento IPTV Premiere"
          title={
            <>
              Fale direto com a <span className="gradient-text">equipe no WhatsApp</span>
            </>
          }
          description="Suporte humano de verdade todos os dias, inclusive em sábados, domingos e horários de jogos ao vivo. Escolha abaixo o assunto ideal."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis e Assinatura",
              d: "Quer testar o sinal 60fps antes do próximo jogo ou fechar seu plano? Chame agora para ativação imediata.",
              k: "Teste e Assinatura IPTV Premiere",
            },
            {
              icon: Clock,
              t: "Renovação de Plano",
              d: "Sua assinatura está perto do vencimento? Renove rapidamente sem perder sua lista de canais esportivos favoritos.",
              k: "Renovação IPTV Premiere",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Precisa configurar um novo player, ajustar o DNS ou instalar na Smart TV? Nossa equipe acompanha passo a passo.",
              k: "Suporte Técnico IPTV Premiere",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="stadium-card flex flex-col rounded-2xl p-7">
              <div className="grid size-11 place-items-center rounded-xl bg-[#22C55E]/15 text-[#A3E635]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-extrabold text-[#F2FBF5]">{t}</h2>
              <p className="mt-2 flex-1 text-sm text-[#9BB8A8] leading-relaxed">{d}</p>
              <div className="mt-5">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 scoreboard-panel rounded-2xl p-10 text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#A3E635]">
            Canal Oficial • Atendimento Diário
          </p>
          <p className="mt-3 font-display text-2xl font-extrabold text-[#F2FBF5] sm:text-3xl tabular-score">
            WhatsApp: {WHATSAPP_DISPLAY}
          </p>
          <p className="mt-2 text-sm text-[#9BB8A8]">
            Resposta ágil em português para todo o Brasil.
          </p>
        </div>
      </section>
    </div>
  );
}
