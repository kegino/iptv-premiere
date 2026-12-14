import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Radio, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Broadcast Live-Status Top Strip */}
      <div className="border-b border-[#A3E635]/20 bg-[#040E09]/95 text-[11px] sm:text-xs text-[#F2FBF5] backdrop-blur-md">
        <div className="container-page flex min-h-8 items-center justify-center gap-2 py-1 text-center">
          <span className="inline-flex items-center gap-1.5 rounded bg-[#22C55E]/20 px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-[#A3E635]">
            <Radio className="size-3 animate-pulse" aria-hidden="true" />
            AO VIVO
          </span>
          <span className="text-[#9BB8A8]">
            Sinal <strong className="text-[#F2FBF5]">60fps de baixa latência</strong> para jogos ao vivo •{" "}
            <a
              href={whatsappUrl("Teste Grátis IPTV Premiere ao Vivo")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#A3E635] underline decoration-[#A3E635]/50 underline-offset-2 hover:text-white"
            >
              Teste grátis no WhatsApp
            </a>
          </span>
        </div>
      </div>

      {/* Main Dark Stadium Navbar */}
      <div
        className={cn(
          "transition-all duration-300",
          scrolled
            ? "border-b border-[#A3E635]/20 bg-[#05110B]/92 backdrop-blur-xl shadow-[0_12px_36px_-16px_rgba(0,0,0,0.85)]"
            : "bg-gradient-to-b from-[#05110B]/90 to-[#05110B]/35 backdrop-blur-sm",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight"
            aria-label="IPTV Premiere — Página Inicial"
          >
            <img
              src="/logo.webp"
              alt="Logo hexagonal PR do IPTV Premiere"
              title="IPTV Premiere"
              width={40}
              height={40}
              decoding="async"
              className="size-10 shrink-0 drop-shadow-[0_0_14px_rgba(34,197,94,0.45)] transition-transform duration-200 hover:scale-105"
            />
            <span className="flex flex-col leading-none">
              <span className="text-lg font-extrabold uppercase tracking-tight text-[#F2FBF5]">
                IPTV <span className="text-[#A3E635]">Premiere</span>
              </span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#22C55E]">
                Broadcast 4K • 60fps
              </span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#9BB8A8] transition-colors hover:bg-[#0C1F15] hover:text-[#F2FBF5]"
                activeProps={{
                  className:
                    "text-[#A3E635] bg-[#0C1F15] border border-[#A3E635]/25",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura IPTV Premiere"
              label="Assinar Agora"
              variant="lime"
              size="sm"
            />
          </div>

          <button
            type="button"
            aria-label={open ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            aria-expanded={open}
            className="lg:hidden inline-flex size-11 items-center justify-center rounded-lg border border-[#A3E635]/20 bg-[#0C1F15] text-[#F2FBF5] hover:border-[#A3E635]/50"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-b border-[#A3E635]/20 bg-[#05110B]/98 backdrop-blur-xl">
          <nav aria-label="Menu móvel" className="container-page flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#9BB8A8] hover:bg-[#0C1F15] hover:text-[#F2FBF5]"
                activeProps={{ className: "text-[#A3E635] bg-[#0C1F15]" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Premiere"
                label="Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV Premiere"
                label="Assinar Agora"
                variant="lime"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
