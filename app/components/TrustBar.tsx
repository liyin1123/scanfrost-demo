const FEATURES = [
  {
    icon: <LeafIcon />,
    title: "Energy Saving",
    desc: "Advanced technology for lower energy use.",
  },
  {
    icon: <WrenchIcon />,
    title: "Nationwide Service",
    desc: "Service centres across Nigeria.",
  },
  {
    icon: <ShieldIcon />,
    title: "Genuine Warranty",
    desc: "Official warranty on all Scanfrost products.",
  },
  {
    icon: <StoreIcon />,
    title: "Authorised Dealers",
    desc: "Buy from trusted dealers near you.",
  },
];

export default function TrustBar() {
  return (
    <section aria-label="Why choose Scanfrost" className="border-y border-border bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <ul
          className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4"
          role="list"
        >
          {FEATURES.map((f, i) => (
            <li
              key={f.title}
              className={`reveal reveal-delay-${i % 3 as 0 | 1 | 2} flex items-start gap-4`}
            >
              <span
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-border bg-surface text-ink-muted"
                aria-hidden="true"
              >
                {f.icon}
              </span>
              <div>
                <p className="text-[0.875rem] font-bold text-ink">{f.title}</p>
                <p className="mt-0.5 text-[0.8125rem] leading-snug text-ink-muted">
                  {f.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LeafIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  );
}

function StoreIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}
