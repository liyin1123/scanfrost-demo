import Image from "next/image";
import Link from "next/link";

/* All product-focused — no people, no interior decor */
const CATEGORIES = [
  {
    label: "Refrigeration",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=400&q=80",
    alt: "Scanfrost double-door refrigerator",
  },
  {
    label: "Cooking",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=400&q=80",
    alt: "Scanfrost cooker appliance",
  },
  {
    label: "Washing Machines",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=400&q=80",
    alt: "Scanfrost front-load washing machine",
  },
  {
    label: "Air Conditioners",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=400&q=80",
    alt: "Scanfrost air conditioner unit",
  },
  {
    label: "Televisions",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=400&q=80",
    alt: "Scanfrost smart television",
  },
  {
    label: "Small Appliances",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=400&q=80",
    alt: "Scanfrost small appliances",
  },
];

export default function Categories() {
  return (
    <section id="categories" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <h2 className="reveal mb-8 text-xl font-bold text-ink sm:mb-10 sm:text-2xl">
          Shop by Category
        </h2>

        <ul
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-4"
          role="list"
        >
          {CATEGORIES.map((cat, i) => (
            <li key={cat.label} className={`reveal reveal-delay-${i % 3 as 0 | 1 | 2}`}>
              <Link
                href={cat.href}
                className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-surface p-3 text-center transition-all duration-200 hover:border-brand/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[oklch(0.13_0_0)]">
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 170px"
                  />
                </div>
                <span className="flex w-full items-center justify-between text-[0.8125rem] font-semibold text-ink">
                  {cat.label}
                  <ChevronRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ChevronRight() {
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
      className="flex-shrink-0 text-ink-faint transition-colors group-hover:text-brand"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
