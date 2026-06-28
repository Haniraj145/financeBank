import { Check } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-11 w-11 shrink-0">
        <div className="absolute inset-0 rounded-full gold-gradient" />
        <div className="absolute inset-1 rounded-full bg-white flex items-center justify-center">
          <Check className="h-5 w-5 text-brand" strokeWidth={3} />
        </div>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-extrabold text-[15px] tracking-tight text-brand">FUTURE FINANCE</div>
          <div className="text-[10px] font-bold tracking-[0.25em] text-foreground/70">BANK</div>
        </div>
      )}
    </div>
  );
}