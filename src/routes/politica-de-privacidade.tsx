import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — IPTV Premiere";
const DESCRIPTION =
  "Política de Privacidade do IPTV Premiere: transparência no tratamento de dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>
      <article className="container-page mx-auto max-w-3xl pb-20">
        <h1 className="font-display text-4xl font-extrabold text-[#F2FBF5] sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-[#9BB8A8]">Última atualização: 16 de abril de 2026</p>

        <div className="mt-8 space-y-6 text-[#9BB8A8] leading-relaxed">
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              1. Informações coletadas
            </h2>
            <p className="mt-2">
              Coletamos apenas os dados estritamente necessários para a entrega do atendimento e ativação do acesso: nome de identificação, número de WhatsApp, dispositivo utilizado e status de confirmação de pagamento enviado pelo gateway parceiro. Nenhum dado de cartão de crédito fica armazenado nos servidores do IPTV Premiere.
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              2. Finalidade de uso
            </h2>
            <p className="mt-2">
              As informações fornecidas são utilizadas exclusivamente para liberação de testes gratuitos, ativação de planos, suporte técnico, avisos operacionais e renovação solicitada pelo usuário. Não vendemos nem compartilhamos dados pessoais com terceiros para fins publicitários.
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              3. Cookies e desempenho
            </h2>
            <p className="mt-2">
              Utilizamos cookies essenciais de navegação e métricas agregadas anônimas para monitorar velocidade de carregamento, estabilidade das páginas e qualidade dos conteúdos publicados.
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              4. Direitos do titular (LGPD)
            </h2>
            <p className="mt-2">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação, correção ou exclusão dos seus dados de contato a qualquer momento diretamente pelo nosso canal de atendimento.
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">5. Contato</h2>
            <p className="mt-2">
              Dúvidas relacionadas à privacidade podem ser enviadas à equipe do IPTV Premiere pelo WhatsApp oficial {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
