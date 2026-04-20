import { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-12 sm:py-16 lg:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function RetroDivider() {
  return (
    <div className="flex items-center justify-center gap-3 text-brand-gold my-2" aria-hidden>
      <span className="block w-12 h-px bg-current opacity-50" />
      <span className="block w-2 h-2 rotate-45 bg-current shadow-[0_0_0_3px_rgba(176,138,64,0.15)]" />
      <span className="block w-12 h-px bg-current opacity-50" />
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="text-xs uppercase tracking-[0.18em] font-semibold text-brand-blue">
      {children}
    </div>
  );
}

export function H2({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-display text-3xl sm:text-4xl lg:text-[44px] text-brand-navy font-semibold leading-[1.1] tracking-tight ${className}`}
    >
      {children}
    </h2>
  );
}

export function Lead({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-lg text-graphite leading-relaxed max-w-2xl ${className}`}>
      {children}
    </p>
  );
}
