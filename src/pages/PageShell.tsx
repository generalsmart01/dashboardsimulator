import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export default function PageShell({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("p-4 sm:p-6", className)}>
      <div className="mb-4 sm:mb-6">
        <h2 className="m-0 text-lg font-bold tracking-tight text-zinc-100">{title}</h2>
        <p className="mt-1 font-mono text-[11px] text-zinc-500">{description}</p>
      </div>
      {children}
    </section>
  );
}
