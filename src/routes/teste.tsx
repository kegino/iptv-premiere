import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Radio } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV Premiere — Experimente 60fps e baixo delay agora";
const DESCRIPTION =
  "Solicite seu teste grátis do IPTV Premiere pelo WhatsApp e comprove ao vivo a estabilidade em 4K 60fps, baixo delay no futebol e 35.000+ canais sem cartão.";

const INCLUDES = [
  "Liberação rápida no WhatsApp sem pedir cartão de crédito",
  "Acesso aos canais esportivos ao vivo em 60fps e baixo delay",
  "Grade completa com 35.000+ canais em 4K, Full HD, HD e SD",
  "Catálogo de filmes, séries, infantis e pay-per-view incluído",
  "Compatível com Smart TV, Fire Stick, TV Box, Android, iPhone e MAG",
  "Acompanhamento humano para instalar e configurar seu player",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Teste Grátis IPTV Premiere"
              title={
                <>
                  Teste o sinal ao vivo <span className="gradient-text">antes de pagar</span>
                </>
              }
              description="Nada melhor do que validar a estabilidade na sua própria Smart TV ou celular antes de escolher um plano. Sem compromisso e sem cadastro burocrático."
              center={false}
            />
            <ul className="mt-8 space-y-3">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-start gap-3 text-[#9BB8A8]">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#A3E635]"
                    aria-hidden="true"
                  />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

          <aside className="scoreboard-panel relative overflow-hidden rounded-3xl p-8 sm:p-10">
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[#A3E635]/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/35 bg-[#05110B]/80 px-3 py-1 text-xs font-display font-bold uppercase tracking-wider text-[#A3E635]">
                <Radio className="size-3.5 animate-pulse" aria-hidden="true" />
                Liberação em minutos
              </div>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-[#F2FBF5] sm:text-3xl">
                3 passos para testar agora mesmo
              </h2>
              <ol className="mt-6 space-y-5 text-sm text-[#9BB8A8]">
                <li className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#22C55E]/20 font-display font-bold text-[#A3E635]">
                    1
                  </span>
                  <span>
                    Clique em <strong className="text-[#F2FBF5]">Solicitar Teste Grátis</strong> para abrir nosso WhatsApp oficial com a mensagem pronta.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#22C55E]/20 font-display font-bold text-[#A3E635]">
                    2
                  </span>
                  <span>
                    Informe qual dispositivo você usa (Smart TV, celular, Fire Stick ou TV Box) e receba seu login temporário + link do app.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#22C55E]/20 font-display font-bold text-[#A3E635]">
                    3
                  </span>
                  <span>
                    Abra um canal esportivo em 4K ou Full HD 60fps e comprove a fluidez e o baixo delay do IPTV Premiere.
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
