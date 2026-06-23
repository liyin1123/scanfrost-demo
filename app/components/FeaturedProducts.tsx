"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* Only product-focused images — no people, no interior decor */
const IMG = {
  fridge:
    "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=600&q=80",
  washer:
    "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80",
  tv: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80",
  small:
    "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=600&q=80",
};

type Product = {
  id: string;
  name: string;
  price: string;
  image: string;
  alt: string;
  features: string[];
};

const PRODUCTS: Record<string, Product[]> = {
  popular: [
    {
      id: "p1",
      name: "518L Side by Side Refrigerator",
      price: "₦1,280,000",
      image: IMG.fridge,
      alt: "Scanfrost side-by-side refrigerator",
      features: ["518L", "Inverter", "No Frost"],
    },
    {
      id: "p2",
      name: "5 Burner Gas Cooker",
      price: "₦421,000",
      image: IMG.small,
      alt: "Scanfrost gas cooker",
      features: ["5 Burners", "Auto Ignition", "Oven"],
    },
    {
      id: "p3",
      name: "11KG Front Load Washer",
      price: "₦501,000",
      image: IMG.washer,
      alt: "Scanfrost front-load washing machine",
      features: ["11KG", "Inverter", "Steam Wash"],
    },
    {
      id: "p4",
      name: "65-Inch Smart TV",
      price: "₦385,000",
      image: IMG.tv,
      alt: "Scanfrost smart television",
      features: ["65 Inch", "4K UHD", "Smart TV"],
    },
  ],
  new: [
    {
      id: "n1",
      name: "303L Chest Freezer",
      price: "₦310,000",
      image: IMG.fridge,
      alt: "Scanfrost chest freezer",
      features: ["303L", "Fast Freeze", "Low Noise"],
    },
    {
      id: "n2",
      name: "Microwave Oven 30L",
      price: "₦89,000",
      image: IMG.small,
      alt: "Scanfrost microwave oven",
      features: ["30L", "Grill", "1000W"],
    },
    {
      id: "n3",
      name: "7KG Top Load Washer",
      price: "₦225,000",
      image: IMG.washer,
      alt: "Scanfrost top-load washing machine",
      features: ["7KG", "6 Programs", "Energy A+"],
    },
    {
      id: "n4",
      name: "1.5HP Inverter Split AC",
      price: "₦290,000",
      image: IMG.small,
      alt: "Scanfrost air conditioner",
      features: ["1.5HP", "Inverter", "WiFi Smart"],
    },
  ],
  bestDeal: [
    {
      id: "b1",
      name: "200L Double Door Fridge",
      price: "₦195,000",
      image: IMG.fridge,
      alt: "Scanfrost double-door refrigerator",
      features: ["200L", "Direct Cool", "Energy A"],
    },
    {
      id: "b2",
      name: "4 Burner Gas Hob",
      price: "₦58,000",
      image: IMG.small,
      alt: "Scanfrost gas hob",
      features: ["4 Burners", "Stainless", "Auto Ignition"],
    },
    {
      id: "b3",
      name: "43-Inch Android TV",
      price: "₦165,000",
      image: IMG.tv,
      alt: "Scanfrost android television",
      features: ["43 Inch", "Full HD", "Android TV"],
    },
    {
      id: "b4",
      name: "Heavy Duty Blender 2L",
      price: "₦25,500",
      image: IMG.small,
      alt: "Scanfrost heavy duty blender",
      features: ["2L", "Heavy Duty", "6 Speed"],
    },
  ],
};

const TABS = [
  { key: "popular", label: "Popular" },
  { key: "new", label: "New" },
  { key: "bestDeal", label: "Best Deal" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState<TabKey>("popular");
  const products = PRODUCTS[activeTab];

  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header row */}
        <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Featured Products
            </h2>

            <div
              className="mt-3 flex items-center"
              role="tablist"
              aria-label="Product filters"
            >
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative mr-6 pb-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    activeTab === tab.key
                      ? "text-brand"
                      : "text-ink-faint hover:text-ink-muted"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.key && (
                    <span
                      className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-brand"
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <Link
            href="#"
            className="flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            View all products
            <ChevronRight />
          </Link>
        </div>

        {/* Product grid */}
        <ul
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="tabpanel"
          aria-live="polite"
        >
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [wished, setWished] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md">
      {/* Image — dark container, object-contain: product floats cleanly */}
      <div className="relative bg-[oklch(0.13_0_0)]">
        <div className="relative aspect-square w-full">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            className="object-contain p-6 transition-transform duration-300 group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
          />
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setWished((v) => !v)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-colors hover:bg-white/30"
        >
          <HeartIcon filled={wished} />
        </button>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[0.875rem] font-semibold leading-snug text-ink">
          {product.name}
        </h3>
        <p className="mt-1.5 text-lg font-bold text-ink">{product.price}</p>

        <ul
          className="mt-3 flex flex-wrap gap-1.5"
          aria-label="Key features"
          role="list"
        >
          {product.features.map((feat) => (
            <li
              key={feat}
              className="rounded-full border border-border px-2 py-0.5 text-[0.6875rem] font-medium text-ink-muted"
            >
              {feat}
            </li>
          ))}
        </ul>

        <Link
          href="#"
          className="mt-4 flex w-full items-center justify-center rounded-full border border-brand py-2 text-[0.8125rem] font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          View Product
        </Link>
      </div>
    </article>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={filled ? "text-brand" : "text-white"}
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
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
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
