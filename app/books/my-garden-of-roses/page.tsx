import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import BookCover from "@/components/ui/BookCover";
import BuyButton from "@/components/ui/BuyButton";
import PricingCard from "@/components/ui/PricingCard";
import NewsletterCapture from "@/components/ui/NewsletterCapture";
import { getBookBySlug } from "@/content/books";
import { author } from "@/content/author";

const book = getBookBySlug("my-garden-of-roses")!;

export const metadata: Metadata = {
  title: book.title,
  description: book.hook,
  alternates: { canonical: `/books/${book.slug}` },
  openGraph: { title: book.title, description: book.hook },
};

const aboutSections = [
  {
    label: "Love",
    text: "Poems that hold love in its fullness — tender, complicated, and real.",
  },
  {
    label: "Loss",
    text: "Grief given room to be grief, without rushing toward resolution.",
  },
  {
    label: "Self-Discovery",
    text: "The quiet work of learning who you are beyond what happened to you.",
  },
  {
    label: "Renewal",
    text: "The season after — where roses bloom again, differently than before.",
  },
];

export default function MyGardenOfRosesPage() {
  return (
    <div data-theme="roses">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Book",
            name: book.title,
            author: { "@type": "Person", name: author.name },
            isbn: book.identifier,
            publisher: author.publisher,
            offers: book.pricing.map((tier) => ({
              "@type": "Offer",
              name: tier.format,
              price: tier.price.replace("$", ""),
              priceCurrency: "USD",
              url: tier.url,
            })),
          }),
        }}
      />

      <section className="py-20 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <BookCover
              coverImage={book.coverImage}
              coverAlt={book.coverAlt}
              aspect="aspect-[3/4]"
              className="max-w-sm mx-auto lg:mx-0"
              priority
            />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {book.subtitle}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
              {book.title}
            </h1>
            <p className="mt-4 text-xl text-muted font-display italic">{book.tagline}</p>
            <p className="mt-6 text-lg text-muted leading-relaxed">{book.hook}</p>
            <BuyButton href={book.pricing[0].url} label="Get the eBook" className="mt-8" />
          </Reveal>
        </Container>
      </section>

      <section className="py-20 border-t border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="About the Book" title="Four seasons of a woman's heart" align="center" />
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {aboutSections.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="rounded-2xl border border-border bg-background p-6 h-full">
                  <p className="font-display text-lg font-medium text-accent">{s.label}</p>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-t border-border">
        <Container className="max-w-2xl">
          <Reveal>
            <SectionHeading eyebrow={book.contentsLabel} title="Inside the collection" align="center" />
            <ul className="mt-8 space-y-3 text-center">
              {book.contents.map((poem) => (
                <li key={poem} className="font-display text-lg text-foreground">
                  {poem}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 border-t border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Get the Book" title="Choose your format" align="center" />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-3 max-w-3xl mx-auto">
            {book.pricing.map((tier, i) => (
              <Reveal key={tier.format} delay={i * 0.08}>
                <PricingCard tier={tier} />
              </Reveal>
            ))}
          </div>

          {book.retailers && (
            <Reveal delay={0.2}>
              <div className="mt-12 text-center">
                <p className="text-sm font-semibold uppercase tracking-wide text-muted">
                  Also available at
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-4">
                  {book.retailers.map((retailer) => (
                    <a
                      key={retailer.name}
                      href={retailer.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-accent px-5 py-2 text-sm font-semibold text-accent hover:bg-accent-soft"
                    >
                      {retailer.name}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      <section className="py-20 border-t border-border text-center">
        <Container>
          <Reveal>
            <h2 className="font-display text-3xl font-medium">
              Let the garden speak to your own season
            </h2>
            <div className="mt-8">
              <BuyButton href={book.pricing[0].url} label="Get the eBook" />
            </div>
          </Reveal>
        </Container>
      </section>

      <NewsletterCapture />
    </div>
  );
}
