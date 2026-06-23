import Image from "next/image";
import Link from "next/link";

const ARTICLES = [
  {
    tag: "Living",
    title: "Creating calm, functional spaces",
    excerpt:
      "Design ideas for modern homes with the right appliances to match.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    alt: "Bright modern living room with yellow armchair",
    href: "#",
  },
  {
    tag: "News",
    title: "New 2024 Kitchen Range",
    excerpt:
      "Discover our latest appliances designed for smarter, more efficient cooking.",
    image:
      "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?auto=format&fit=crop&w=800&q=80",
    alt: "Modern kitchen with range hood and stainless appliances",
    href: "#",
  },
  {
    tag: "Tips",
    title: "How to choose the right refrigerator",
    excerpt:
      "A quick guide to finding your perfect fit — capacity, features, and budget.",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=80",
    alt: "Minimal home office with green-painted wall",
    href: "#",
  },
];

export default function NewsSection() {
  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header */}
        <div className="reveal mb-8 flex items-end justify-between sm:mb-10">
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            Inspiration &amp; News
          </h2>
          <Link
            href="#"
            className="flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            View all articles
            <ChevronRight />
          </Link>
        </div>

        {/* Articles grid */}
        <ul
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
        >
          {ARTICLES.map((article, i) => (
            <li
              key={article.title}
              className={`reveal reveal-delay-${i as 0 | 1 | 2}`}
            >
              <article className="group flex flex-col rounded-xl border border-border bg-white overflow-hidden transition-shadow hover:shadow-md h-full">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 370px"
                  />
                  {/* Tag chip */}
                  <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wide text-white">
                    {article.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[0.9375rem] font-bold leading-snug text-ink">
                    {article.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-ink-muted line-clamp-2">
                    {article.excerpt}
                  </p>
                  <Link
                    href={article.href}
                    className="mt-4 flex items-center gap-1.5 text-[0.8125rem] font-semibold text-brand hover:underline"
                    aria-label={`Read more about ${article.title}`}
                  >
                    Read more
                    <ChevronRight />
                  </Link>
                </div>
              </article>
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
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
