import Link from "next/link";

const SUPPORT = [
  {
    icon: <BulkIcon />,
    title: "Bulk Purchase & Distributor Requests",
    desc: "Partner with us for scalable supply solutions.",
    cta: "Request a Quote",
    href: "#",
  },
  {
    icon: <ServiceIcon />,
    title: "Service Request",
    desc: "We're here to help you keep going.",
    cta: "Chat with Us",
    href: "#",
  },
  {
    icon: <HeadsetIcon />,
    title: "Need Support?",
    desc: "Talk to our team for product or service help.",
    cta: "Chat with Us",
    href: "#",
  },
];

export default function SupportStrip() {
  return (
    <section
      id="contact"
      className="border-t border-border bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <ul
          className="grid grid-cols-1 gap-0 divide-y divide-border rounded-2xl border border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          role="list"
        >
          {SUPPORT.map((item, i) => (
            <li
              key={item.title}
              className={`reveal reveal-delay-${i as 0 | 1 | 2} flex flex-col items-start gap-3 p-7`}
            >
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink-muted"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div className="flex-1">
                <h3 className="text-[0.9375rem] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-ink-muted">
                  {item.desc}
                </p>
              </div>
              <Link
                href={item.href}
                className="mt-1 flex items-center gap-1.5 text-[0.8125rem] font-semibold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {item.cta}
                <ChevronRight />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BulkIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ServiceIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l1.8-1.8a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.01z" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
      <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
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
