import Link from "next/link";

export function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel?: string;
}) {
  return (
    <section className="navy-hero-grid py-14 sm:py-20">
      <div className="container-clinic text-center">
        {breadcrumbLabel && (
          <div className="mb-4 flex items-center justify-center gap-2 text-xs text-white/70">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/95">{breadcrumbLabel}</span>
          </div>
        )}
        <div className="mb-3 flex justify-center">
          <span className="eyebrow-label eyebrow-label-light">{eyebrow}</span>
        </div>
        <h1 className="font-display mx-auto max-w-3xl text-3xl font-medium tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#eaedf7]/90 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

