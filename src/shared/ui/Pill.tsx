import type { ReactNode } from "react";
import { Badge } from "./shadcn";

interface PillProps {
  children: ReactNode;
  active?: boolean;
  /** When given, the pill renders as a button. */
  onClick?: () => void;
}

/** Small rounded tag (a shadcn Badge); clickable when onClick is set. */
export function Pill({ children, active = false, onClick }: PillProps) {
  const variant = active || onClick ? "accent" : "outline";
  const className = "mr-1 mb-1 rounded-full font-normal";
  if (onClick) {
    return (
      <Badge asChild variant={variant} className={`${className} cursor-pointer hover:bg-primary/10`} data-active={active}>
        <button type="button" onClick={onClick}>
          {children}
        </button>
      </Badge>
    );
  }
  return (
    <Badge variant={variant} className={className} data-active={active}>
      {children}
    </Badge>
  );
}
