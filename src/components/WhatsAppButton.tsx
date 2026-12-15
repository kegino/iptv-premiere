import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "lime" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2.5 font-display font-bold tracking-tight rounded-xl transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-[#22C55E] text-[#03140A] shadow-[0_12px_32px_-10px_rgba(34,197,94,0.6)] hover:bg-[#2BD96B]",
  lime:
    "bg-[#A3E635] text-[#05110B] shadow-[0_12px_32px_-10px_rgba(163,230,53,0.6)] hover:bg-[#B4F14E]",
  secondary:
    "bg-[#102A1C] text-[#F2FBF5] border border-[#A3E635]/30 hover:border-[#A3E635]/60 hover:bg-[#143524]",
  whatsapp:
    "bg-[#15803D] text-white shadow-[0_12px_32px_-10px_rgba(22,163,74,0.65)] hover:bg-[#166534]",
  ghost:
    "text-[#F2FBF5] border border-[#A3E635]/20 bg-[#0C1F15]/60 hover:bg-[#102A1C] hover:border-[#A3E635]/45",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base sm:text-lg",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV Premiere",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
