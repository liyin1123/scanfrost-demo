import Image from "next/image";
import Link from "next/link";

/* Verified product-focused images — no people, no interior decor */
const HERO_PRODUCTS = [
  {
    src: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=700&q=85",
    alt: "Scanfrost side-by-side refrigerator",
  },
  {
    src: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=700&q=85",
    alt: "Scanfrost smart television",
  },
  {
    src: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=700&q=85",
    alt: "Scanfrost front-load washing machine",
  },
  {
    src: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=700&q=85",
    alt: "Scanfrost small appliance",
  },
];

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[580px]">
        {/* ── Left: Text panel ──────────────────────────────── */}
        <div className="flex items-center justify-center bg-white px-6 py-16 sm:px-10 lg:justify-start lg:py-24 lg:pl-12 xl:pl-20">
          <div className="max-w-[500px]">
            <p className="hero-text mb-5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-brand">
              Smart Home Appliances
            </p>

            <h1
              className="hero-text-2 text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[3.25rem] lg:text-[3.75rem]"
              style={{ textWrap: "balance" } as React.CSSProperties}
            >
              Designed for everyday comfort
            </h1>

            <p className="hero-text-3 mt-5 text-[1.0625rem] leading-relaxed text-ink-muted">
              Smart technology. Trusted performance.
              <br />
              Built for modern living.
            </p>

            <div className="hero-text-3 mt-8 flex flex-wrap gap-3">
              <Link
                href="#categories"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Explore Products
                <ArrowRight />
              </Link>
              <Link
                href="#where-to-buy"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Find a Dealer
              </Link>
            </div>
          </div>
        </div>

        {/* ── Right: Product grid ───────────────────────────── */}
        {/* Mobile: 2-col strip, Desktop: 2×2 grid, full height */}
        <div
          className="hero-image grid grid-cols-2 gap-[1px] bg-[oklch(0.18_0_0)] lg:grid-rows-2"
          aria-label="Featured Scanfrost appliances"
        >
          {HERO_PRODUCTS.map((p, i) => (
            <div
              key={p.alt}
              className="relative aspect-square bg-[oklch(0.13_0_0)] lg:aspect-auto"
              aria-hidden={i > 1 ? "true" : undefined}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-contain p-6 transition-transform duration-500 hover:scale-[1.04]"
                sizes="(max-width: 1024px) 50vw, 25vw"
                priority={i < 2}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
