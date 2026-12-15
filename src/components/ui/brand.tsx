import { Wallet } from "lucide-react";

import { cn } from "@/lib/utils";

const sizeMap = {
  md: { icon: "h-6 w-6", title: "text-lg", wrap: "gap-2.5" },
  lg: { icon: "h-8 w-8", title: "text-2xl", wrap: "gap-3" },
} as const;

export function Brand({ size = "md" }: { size?: keyof typeof sizeMap }) {
  const s = sizeMap[size];
  return (
    <div className={cn("flex items-center", s.wrap)}>
      <span className="grid place-items-center rounded-md bg-primary text-primary-foreground p-1.5">
        <Wallet className={s.icon} aria-hidden />
      </span>
      <div className="leading-tight">
        <p className={cn("font-semibold tracking-tight", s.title)}>FinPlan</p>
        <p className="text-xs text-muted-foreground">Meu Norte</p>
      </div>
    </div>
  );
}
