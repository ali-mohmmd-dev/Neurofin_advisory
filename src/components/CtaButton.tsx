"use client";

import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CtaButtonProps {
  href: string;
  label: string;
  className?: string;
  external?: boolean;
}

const CtaButton = ({ href, label, className, external = false }: CtaButtonProps) => {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "group relative inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full overflow-hidden transition-all hover:pr-[var(--px40)] shadow-lg shadow-primary/20",
        className
      )}
    >
      <span className="relative z-10 font-medium text-sm md:text-[length:var(--px16)]">
        {label}
      </span>
      <ArrowUpRight
        size={18}
        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </a>
  );
};

export default CtaButton;
