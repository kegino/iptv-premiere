import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos IPTV Premiere — Assinatura a partir de R$35/mês em 4K 60fps";
const DESCRIPTION =
  "Confira os planos do IPTV Premiere: Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300. 35.000+ canais, futebol ao vivo em 60fps, filmes e séries sem travar.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV Premiere",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV Premiere ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos IPTV Premiere"
          title={
            <>
              Escolha seu plano e <span className="gradient-text">entre em campo hoje</span>
            </>
          }
          description="Todos os planos incluem exatamente o mesmo servidor H265 de baixa latência, 60fps esportivos e 35.000+ canais — você só decide o período de economia."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-16 stadium-card rounded-3xl p-8 sm:p-10 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#A3E635]/30 bg-[#05110B]/70 px-3.5 py-1 text-xs font-semibold text-[#A3E635]">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Pagamento protegido • Pix, Cartão ou Boleto
          </div>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-[#F2FBF5] sm:text-3xl">
            Quer testar antes de fechar o plano anual?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[#9BB8A8]">
            Chame nossa equipe no WhatsApp, receba seu acesso gratuito em minutos e comprove a estabilidade nos canais de futebol ao vivo antes de assinar.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos IPTV Premiere"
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
      </section>
    </div>
  );
}
