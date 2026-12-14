import { Link } from "@tanstack/react-router";
import { Radio } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-[#A3E635]/20 bg-[#040D08]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link to="/" className="inline-flex items-center gap-3 font-display text-xl font-bold">
            <img
              src="/logo.webp"
              alt="Logo hexagonal PR do IPTV Premiere"
              title="IPTV Premiere"
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="size-10 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span className="text-xl font-extrabold uppercase tracking-tight text-[#F2FBF5]">
              IPTV <span className="text-[#A3E635]">Premiere</span>
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm text-[#9BB8A8] leading-relaxed">
            IPTV Premiere entrega futebol ao vivo em 4K 60fps com baixíssimo delay, mais de 35.000 canais, filmes, séries e suporte humano todos os dias no WhatsApp — inclusive nos jogos de domingo.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#A3E635]/20 bg-[#0C1F15] px-3 py-1.5 text-xs text-[#9BB8A8]">
            <Radio className="size-3.5 text-[#22C55E]" aria-hidden="true" />
            <span>Servidores H265 monitorados em tempo real</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              keyword="Teste Grátis IPTV Premiere"
              label="Teste Grátis"
              variant="whatsapp"
              size="sm"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV Premiere"
              label="Assinar Agora"
              variant="lime"
              size="sm"
            />
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#A3E635]">
            Navegação
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#9BB8A8]">
            <li><Link to="/planos" className="hover:text-[#F2FBF5] transition-colors">Planos IPTV Premiere</Link></li>
            <li><Link to="/beneficios" className="hover:text-[#F2FBF5] transition-colors">Benefícios 60fps</Link></li>
            <li><Link to="/como-funciona" className="hover:text-[#F2FBF5] transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-[#F2FBF5] transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-[#F2FBF5] transition-colors">Blog Esportivo</Link></li>
            <li><Link to="/faq" className="hover:text-[#F2FBF5] transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#A3E635]">
            Institucional & Legal
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#9BB8A8]">
            <li><Link to="/contato" className="hover:text-[#F2FBF5] transition-colors">Contato & Suporte</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-[#F2FBF5] transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-[#F2FBF5] transition-colors">Termos de Uso</Link></li>
            <li><a href="/rss.xml" className="hover:text-[#F2FBF5] transition-colors">Feed RSS do Blog</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#A3E635]/15">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-[#9BB8A8] sm:flex-row">
          <p>© {year} IPTV Premiere. Todos os direitos reservados.</p>
          <p>Qualidade 4K / Full HD / 60fps • Compatível com M3U, MAG, HLS, MPEGTS e RTMP.</p>
        </div>
      </div>
    </footer>
  );
}
