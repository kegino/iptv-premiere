import { Check, Trophy } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyNote: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo (esportes, abertos e pagos)",
  "Canais Premiere, Futebol e Esportes em 60fps",
  "Filmes e Séries em catálogo atualizado",
  "Qualidade 4K, Full HD, HD e SD",
  "Desenhos, Infantil e Categoria Adulto (+18)",
  "Áudio Dublado e Conteúdos Legendados",
  "Servidor H265 Sem Travamentos em clássicos",
  "Compatível com M3U, MAG, HLS, MPEGTS e RTMP",
  "Ativação rápida e suporte humano no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso completo",
    monthlyNote: "Sem fidelidade • Renove quando quiser",
    keyword: "Plano Mensal IPTV Premiere",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    period: "3 meses de acesso completo",
    monthlyNote: "Equivale a R$33,33/mês • Economize R$5",
    keyword: "Plano Trimestral IPTV Premiere",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses de acesso completo",
    monthlyNote: "Equivale a R$28,33/mês • Economize R$40",
    keyword: "Plano Semestral IPTV Premiere",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    period: "12 meses de acesso completo",
    monthlyNote: "Equivale a R$25,00/mês • Economize R$120",
    keyword: "Plano Anual IPTV Premiere",
    featured: true,
    badge: "Campeão em Economia",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "border-2 border-[#A3E635] bg-gradient-to-b from-[#113120] via-[#0C1F15] to-[#08160F] shadow-[0_0_0_1px_rgba(163,230,53,0.4),0_24px_60px_-20px_rgba(163,230,53,0.35)]"
          : "stadium-card hover:border-[#A3E635]/45",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#A3E635] px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-wider text-[#05110B] shadow-md">
          <Trophy className="size-3.5" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="border-b border-[#A3E635]/15 pb-5 text-center">
        <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#22C55E]">
          Temporada {plan.name}
        </p>
        <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F2FBF5]">{plan.name}</h3>
        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span className="font-display text-5xl font-extrabold tracking-tight text-[#F2FBF5] tabular-score">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-sm font-medium text-[#A3E635]">{plan.period}</p>
        <p className="mt-1 text-xs text-[#9BB8A8]">{plan.monthlyNote}</p>
      </header>

      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#22C55E]/20 text-[#A3E635]">
              <Check className="size-3" aria-hidden="true" />
            </span>
            <span className="text-[#9BB8A8] leading-snug">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "lime" : "primary"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} IPTV Premiere`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
