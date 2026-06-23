import Link from "next/link";

const FOOTER_LINKS = [
  {
    heading: "Products",
    links: [
      { label: "Refrigerators", href: "#" },
      { label: "Gas Cookers", href: "#" },
      { label: "Washing Machines", href: "#" },
      { label: "Air Conditioners", href: "#" },
      { label: "Televisions", href: "#" },
      { label: "Small Appliances", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "News & Press", href: "#" },
      { label: "Become a Dealer", href: "#" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Find a Dealer", href: "#" },
      { label: "Service Request", href: "#" },
      { label: "Warranty Information", href: "#" },
      { label: "FAQs", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-ink text-white">
      {/* Main footer */}
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-12">
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <ScanfrostMark />
              <span className="text-[1.0625rem] font-bold tracking-tight text-white">
                Scanfrost
              </span>
            </Link>
            <p className="mt-4 max-w-[30ch] text-[0.8125rem] leading-relaxed text-white/60">
              Smart technology. Trusted performance. Built for modern living in
              Nigeria.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <SocialLink label="Facebook" href="#">
                <FacebookIcon />
              </SocialLink>
              <SocialLink label="Instagram" href="#">
                <InstagramIcon />
              </SocialLink>
              <SocialLink label="Twitter / X" href="#">
                <TwitterIcon />
              </SocialLink>
              <SocialLink label="YouTube" href="#">
                <YoutubeIcon />
              </SocialLink>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h3 className="mb-4 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-white/40">
                {col.heading}
              </h3>
              <ul className="flex flex-col gap-2.5" role="list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[0.8125rem] text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
          <p className="text-[0.75rem] text-white/40">
            &copy; {new Date().getFullYear()} Scanfrost Nigeria Limited. All
            rights reserved.
          </p>
          <nav aria-label="Legal links" className="flex gap-5">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-[0.75rem] text-white/40 hover:text-white/70 transition-colors"
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function ScanfrostMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <rect x="0" y="0" width="11" height="11" rx="2" fill="#E53029" />
      <rect x="15" y="0" width="11" height="11" rx="2" fill="#E53029" />
      <rect x="0" y="15" width="11" height="11" rx="2" fill="#E53029" />
      <rect x="15" y="15" width="11" height="11" rx="2" fill="#E53029" />
    </svg>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
    >
      {children}
    </Link>
  );
}

function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
    </svg>
  );
}
