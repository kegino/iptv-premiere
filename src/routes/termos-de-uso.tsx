import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV Premiere";
const DESCRIPTION =
  "Termos de Uso do IPTV Premiere: condições de contratação dos planos, uso individual do acesso e suporte técnico.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>
      <article className="container-page mx-auto max-w-3xl pb-20">
        <h1 className="font-display text-4xl font-extrabold text-[#F2FBF5] sm:text-5xl">
          Termos de Uso
        </h1>
        <p className="mt-4 text-sm text-[#9BB8A8]">Última atualização: 16 de abril de 2026</p>

        <div className="mt-8 space-y-6 text-[#9BB8A8] leading-relaxed">
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              1. Aceitação dos termos
            </h2>
            <p className="mt-2">
              Ao solicitar um teste gratuito ou contratar qualquer plano do IPTV Premiere, o usuário confirma que leu, compreendeu e concorda com estes Termos de Uso e com a Política de Privacidade vigente.
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              2. Objeto do serviço
            </h2>
            <p className="mt-2">
              O IPTV Premiere fornece credenciais de acesso a listas de reprodução compatíveis com protocolos M3U, MAG, HLS, MPEGTS e RTMP, válidas pelo ciclo contratado (mensal, trimestral, semestral ou anual).
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              3. Uso pessoal e simultaneidade
            </h2>
            <p className="mt-2">
              As credenciais são de uso pessoal e intransferível. Cada assinatura padrão permite uma tela ativa simultânea; caso o usuário necessite de conexões simultâneas extras, deve contratar ponto adicional junto ao suporte.
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              4. Pagamento, ativação e renovação
            </h2>
            <p className="mt-2">
              A ativação ocorre em poucos minutos após a confirmação do pagamento no gateway oficial. Os planos não possuem fidelidade nem renovação automática: ao final do período, o cliente decide livremente se deseja renovar.
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              5. Suporte técnico
            </h2>
            <p className="mt-2">
              O atendimento é realizado por equipe humana via WhatsApp todos os dias, abrangendo orientações de instalação, configuração de players compatíveis e otimização de rede.
            </p>
          </section>
          <section className="stadium-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F2FBF5]">
              6. Atualizações deste documento
            </h2>
            <p className="mt-2">
              Estes termos podem ser atualizados periodicamente para refletir melhorias operacionais. A versão mais recente permanecerá sempre acessível nesta página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
