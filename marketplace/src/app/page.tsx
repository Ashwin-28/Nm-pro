import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="px-6 sm:px-10 md:px-16 lg:px-24 py-16 md:py-24">
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6 animate-fade-up">
          <span className="inline-flex items-center rounded-full border border-[--color-border] bg-[--color-muted] px-3 py-1 text-xs text-[--color-muted-foreground]">
            Premium freelance services, on demand
          </span>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.05]">
            Hire elite talent to build, brand, and grow.
          </h1>
          <p className="text-[--color-muted-foreground] max-w-prose">
            NovaMarket connects you with vetted designers, developers, and marketers. Fixed-price gigs with fast delivery and zero hassle.
          </p>
          <div className="flex gap-3">
            <Link href="#explore" className="btn-primary rounded-xl px-5 py-3 text-sm font-medium shadow-[0_10px_30px_rgba(108,140,255,.2)]">
              Explore gigs
            </Link>
            <Link href="#sell" className="rounded-xl border border-[--color-border] bg-[--color-card] text-[--color-foreground] px-5 py-3 text-sm font-medium">
              Become a seller
            </Link>
          </div>
        </div>
        <div className="relative md:justify-self-end">
          <div className="h-64 md:h-80 w-full md:w-[520px] card overflow-hidden animate-float">
            <div className="absolute inset-0 shimmer rounded-[14px]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(108,140,255,.12)] via-transparent to-[rgba(33,208,178,.12)]" />
          </div>
          <div className="absolute -bottom-4 left-6 right-6 mx-auto flex items-center gap-3 rounded-xl bg-[--color-background]/60 backdrop-blur border border-[--color-border] p-2">
            <div className="h-8 w-8 rounded-full bg-[--color-brand]" />
            <div className="text-sm">
              <p className="text-[--color-foreground]">Top-rated seller</p>
              <p className="text-[--color-muted-foreground] text-xs">99% job success</p>
            </div>
            <ArrowRight className="ml-auto opacity-70" size={18} />
          </div>
        </div>
      </section>

      <section id="explore" className="mt-20 md:mt-28">
        <h2 className="text-xl tracking-tight text-[--color-muted-foreground]">Popular categories</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {["Design", "Development", "Marketing", "AI & Data"].map((cat) => (
            <div key={cat} className="card p-5 hover:translate-y-[-2px] transition-transform">
              <div className="h-10 w-10 rounded-md bg-[--color-brand] opacity-90" />
              <p className="mt-4 font-medium">{cat}</p>
              <p className="text-sm text-[--color-muted-foreground]">Handpicked gigs by verified pros.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
