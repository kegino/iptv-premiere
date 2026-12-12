import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como funciona o IPTV Premiere — Instale e assista ao vivo em minutos";
const DESCRIPTION =
  "Veja passo a passo como funciona o IPTV Premiere: peça o teste grátis, instale na Smart TV ou celular e assista futebol em 4K 60fps sem travar.";

const STEPS = [
  {
    n: "01",
    t: "Peça seu teste grátis ou escolha o plano",
    d: "Chame no WhatsApp para experimentar antes do jogo ou selecione direto entre os planos Mensal, Trimestral, Semestral ou Anual.",
  },
  {
    n: "02",
    t: "Informe o aparelho que vai usar",
    d: "Conte se vai assistir em Smart TV (Samsung, LG, Android TV, Roku), Fire Stick, TV Box, celular Android, iPhone ou MAG.",
  },
  {
    n: "03",
    t: "Receba os dados e tutorial rápido",
    d: "Em poucos minutos enviamos seu usuário, senha, URL M3U/Xtream e o passo a passo exato para o aplicativo ideal.",
  },
  {
    n: "04",
    t: "Configure o player com nosso apoio",
    d: "Instale o aplicativo indicado (TiviMate, XCIPTV, IPTV Smarters, SmartOne) e insira os dados. Se precisar, configuramos junto com você.",
  },
  {
    n: "05",
    t: "Escolha a qualidade ideal da sua rede",
    d: "Alterne facilmente entre 4K, Full HD 60fps, HD e H265 de acordo com a velocidade da sua internet em casa ou no 4G/5G.",
  },
  {
    n: "06",
    t: "Curta todos os jogos com suporte diário",
    d: "Acompanhe a temporada inteira com baixíssimo delay e atendimento humano sempre disponível no WhatsApp para renovações e ajustes.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar e assistir o IPTV Premiere ao vivo",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Como Funciona"
          title={
            <>
              Da mensagem no WhatsApp ao <span className="gradient-text">jogo em 4K 60fps</span>
            </>
          }
          description="Seis etapas diretas, sem aparelho proprietário e sem complicação técnica — pronto antes da bola rolar."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="stadium-card rounded-2xl p-7">
              <span className="font-display text-4xl font-extrabold gradient-text tabular-score">
                {s.n}
              </span>
              <h2 className="mt-3 font-display text-xl font-extrabold text-[#F2FBF5]">{s.t}</h2>
              <p className="mt-2 text-sm text-[#9BB8A8] leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação IPTV Premiere"
            label="Pedir Teste Grátis Agora"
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
      </section>
    </div>
  );
}
