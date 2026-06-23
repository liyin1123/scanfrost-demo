"use client";

import { useState } from "react";
import Link from "next/link";

const DEALERS = [
  {
    name: "Best Home Appliances",
    address: "Ikeja, Lagos State",
    distance: "3.2 km",
  },
  {
    name: "Scanfrost Exclusive Store",
    address: "Victoria Island, Lagos State",
    distance: "4.1 km",
  },
  {
    name: "Emeka Electricals Ltd.",
    address: "Surulere, Lagos State",
    distance: "6.3 km",
  },
];

const PRODUCTS = [
  "Select product",
  "Refrigerators",
  "Gas Cookers",
  "Washing Machines",
  "Air Conditioners",
  "Televisions",
  "Small Appliances",
];

const STATES = [
  "Select state",
  "Lagos",
  "Abuja",
  "Rivers",
  "Kano",
  "Ogun",
  "Oyo",
  "Anambra",
  "Enugu",
  "Delta",
];

export default function WhereToBuy() {
  const [query, setQuery] = useState("");

  return (
    <section id="where-to-buy" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="reveal mb-8 sm:mb-10">
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            Where to Buy
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Find authorised dealers near you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Left: Search + results */}
          <div className="reveal flex flex-col gap-4">
            {/* Search input */}
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                type="search"
                placeholder="Search location or dealer name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface py-3 pl-10 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                aria-label="Search dealers"
              />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="product-filter" className="sr-only">
                  Filter by product
                </label>
                <select
                  id="product-filter"
                  className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm text-ink-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p} value={p === "Select product" ? "" : p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="state-filter" className="sr-only">
                  Filter by state
                </label>
                <select
                  id="state-filter"
                  className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm text-ink-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                >
                  {STATES.map((s) => (
                    <option key={s} value={s === "Select state" ? "" : s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Dealer list */}
            <ul className="flex flex-col gap-0 divide-y divide-border rounded-xl border border-border bg-surface" role="list" aria-label="Nearby dealers">
              {DEALERS.map((dealer) => (
                <li
                  key={dealer.name}
                  className="flex items-center gap-3 px-4 py-4"
                >
                  <span
                    className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand text-white"
                    aria-hidden="true"
                  >
                    <PinIcon />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.875rem] font-semibold text-ink">
                      {dealer.name}
                    </p>
                    <p className="text-[0.8125rem] text-ink-muted">
                      {dealer.address}
                    </p>
                  </div>
                  <span className="flex-shrink-0 text-[0.8125rem] font-medium text-ink-faint">
                    {dealer.distance}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="#"
              className="flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              View all dealers
              <ChevronRight />
            </Link>
          </div>

          {/* Right: Map placeholder */}
          <div className="reveal reveal-delay-1">
            <div className="relative h-80 overflow-hidden rounded-2xl lg:h-full lg:min-h-[360px]">
              <MapPlaceholder />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MapPlaceholder() {
  return (
    <div className="relative h-full w-full bg-[#e8ede8]" aria-label="Map showing dealer locations in Lagos, Nigeria" role="img">
      {/* Road grid lines */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* Horizontal roads */}
        <line x1="0" y1="120" x2="600" y2="120" stroke="#d0d9d0" strokeWidth="8" />
        <line x1="0" y1="200" x2="600" y2="200" stroke="#d0d9d0" strokeWidth="5" />
        <line x1="0" y1="290" x2="600" y2="290" stroke="#d0d9d0" strokeWidth="8" />
        <line x1="0" y1="155" x2="600" y2="170" stroke="#d0d9d0" strokeWidth="3" />
        <line x1="0" y1="240" x2="600" y2="255" stroke="#d0d9d0" strokeWidth="3" />

        {/* Vertical roads */}
        <line x1="90" y1="0" x2="90" y2="400" stroke="#d0d9d0" strokeWidth="8" />
        <line x1="220" y1="0" x2="220" y2="400" stroke="#d0d9d0" strokeWidth="5" />
        <line x1="360" y1="0" x2="360" y2="400" stroke="#d0d9d0" strokeWidth="8" />
        <line x1="490" y1="0" x2="490" y2="400" stroke="#d0d9d0" strokeWidth="5" />
        <line x1="155" y1="0" x2="155" y2="400" stroke="#d0d9d0" strokeWidth="3" />

        {/* Diagonal/curved road */}
        <path d="M 0 80 Q 200 180 400 160 Q 500 150 600 90" stroke="#d0d9d0" strokeWidth="6" fill="none" />

        {/* Block fills */}
        <rect x="100" y="130" width="110" height="60" fill="#dce5dc" rx="2" />
        <rect x="230" y="130" width="120" height="60" fill="#dce5dc" rx="2" />
        <rect x="370" y="130" width="110" height="60" fill="#dce5dc" rx="2" />
        <rect x="100" y="210" width="110" height="70" fill="#dce5dc" rx="2" />
        <rect x="230" y="210" width="120" height="70" fill="#dce5dc" rx="2" />
        <rect x="370" y="210" width="110" height="70" fill="#dce5dc" rx="2" />
        <rect x="100" y="30" width="110" height="80" fill="#dce5dc" rx="2" />
        <rect x="230" y="30" width="120" height="80" fill="#dce5dc" rx="2" />

        {/* Map pins */}
        <g transform="translate(185, 108)">
          <circle cx="0" cy="0" r="10" fill="#E53029" />
          <text x="0" y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">1</text>
        </g>
        <g transform="translate(310, 178)">
          <circle cx="0" cy="0" r="10" fill="#E53029" />
          <text x="0" y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">2</text>
        </g>
        <g transform="translate(430, 145)">
          <circle cx="0" cy="0" r="10" fill="#E53029" />
          <text x="0" y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">3</text>
        </g>
        <g transform="translate(140, 260)">
          <circle cx="0" cy="0" r="8" fill="#E53029" opacity="0.6" />
        </g>
        <g transform="translate(500, 250)">
          <circle cx="0" cy="0" r="8" fill="#E53029" opacity="0.6" />
        </g>

        {/* Lagos label */}
        <text x="300" y="335" textAnchor="middle" fill="#8a9b8a" fontSize="22" fontWeight="600" fontFamily="system-ui, sans-serif">Lagos</text>
      </svg>

      {/* Attribution-style overlay */}
      <div className="absolute bottom-3 right-3 rounded-md bg-white/80 px-2 py-1 text-[0.65rem] text-ink-faint">
        Dealer map — Lagos, Nigeria
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
