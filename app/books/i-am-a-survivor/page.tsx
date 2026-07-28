import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import BookCover from "@/components/ui/BookCover";
import BuyButton from "@/components/ui/BuyButton";
import PricingCard from "@/components/ui/PricingCard";
import VideoEmbed from "@/components/ui/VideoEmbed";
import NewsletterCapture from "@/components/ui/NewsletterCapture";
import { getBookBySlug } from "@/content/books";
import { getReviewsByBook } from "@/content/reviews";
import { getMediaByBook } from "@/content/media";
import { author } from "@/content/author";

const book = getBookBySlug("i-am-a-survivor")!;
const reviews = getReviewsByBook(book.slug);
const relatedMedia = getMediaByBook(book.slug).slice(0, 4);

export const metadata: Metadata = {
  title: book.title,
  description: book.hook,
  alternates: { canonical: `/books/${book.slug}` },
  openGraph: { title: book.title, description: book.hook },
};

const benefits = [
  {
    label: "Experience",
    text: "Walk through Janice's diagnosis, surgery, and the loss of her home as she lived it.",
  },
  {
    label: "Motivation",
    text: "Find the will to keep going in a story that refuses to sugarcoat hardship.",
  },
  {
    label: "Goals",
    text: "See what it looks like to rebuild a life, one honest decision at a time.",
  },
  {
    label: "Vision",
    text: "Reframe survival not as a single moment, but as a daily practice of faith.",
  },
];

export default function IAmASurvivorPage() {
  return (
    <div data-theme="survivor">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Book",
            name: book.title,
            author: { "@type": "Person", name: author.name },
            bookFormat: "https://schema.org/Paperback",
            isbn: "196190893X",
            publisher: author.publisher,
            offers: book.pricing.map((tier) => ({
              "@type": "Offer",
              name: tier.format,
              price: tier.price.replace("$", ""),
              priceCurrency: "USD",
              url: tier.url,
            })),
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5",
              reviewCount: String(reviews.length),
            },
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
            <BuyButton href={book.pricing[2].url} label="Buy the Paperback" className="mt-8" />
          </Reveal>
        </Container>
      </section>

      <section className="py-20 border-t border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Why This Book" title="A story that meets you where you are" align="center" />
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal key={b.label} delay={i * 0.08}>
                <div className="rounded-2xl border border-border bg-background p-6 h-full">
                  <p className="font-display text-lg font-medium text-accent">{b.label}</p>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-t border-border">
        <Container className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow={book.contentsLabel} title="Inside the memoir" />
            <ol className="mt-6 space-y-3">
              {book.contents.map((chapter, i) => (
                <li key={chapter} className="flex gap-4 text-muted leading-relaxed">
                  <span className="font-display text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>{chapter}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          {book.extra && (
            <Reveal delay={0.1}>
              <SectionHeading eyebrow={book.extra.label} title="Poems woven throughout" />
              <ul className="mt-6 flex flex-wrap gap-3">
                {book.extra.items.map((poem) => (
                  <li
                    key={poem}
                    className="rounded-full border border-accent-soft bg-accent-soft px-4 py-2 text-sm font-medium text-accent"
                  >
                    {poem}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </Container>
      </section>

      <section className="py-20 border-t border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Get the Book" title="Choose your format" align="center" />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {book.pricing.map((tier, i) => (
              <Reveal key={tier.format} delay={i * 0.08}>
                <PricingCard tier={tier} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-t border-border">
        <Container className="max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="The Author" title="About Janice E. Holliman" />
            <p className="mt-6 text-muted leading-relaxed">{author.shortBio}</p>
          </Reveal>
        </Container>
      </section>

      {reviews.length > 0 && (
        <section className="py-20 border-t border-border bg-surface">
          <Container>
            <Reveal>
              <SectionHeading eyebrow="Reviews" title="What readers are saying" align="center" />
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {reviews.map((review, i) => (
                <Reveal key={review.title} delay={i * 0.08}>
                  <blockquote className="h-full rounded-2xl border border-border bg-background p-6">
                    <p className="font-display text-lg font-medium">&ldquo;{review.title}&rdquo;</p>
                    <footer className="mt-3 text-sm text-muted">— {review.reviewer}, Amazon</footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {relatedMedia.length > 0 && (
        <section className="py-20 border-t border-border">
          <Container>
            <Reveal>
              <SectionHeading eyebrow="Related Media" title="Hear Janice tell it" />
            </Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {relatedMedia.map((item, i) => (
                <Reveal key={item.id} delay={i * 0.08}>
                  <VideoEmbed youtubeId={item.youtubeId} title={item.title} />
                  <p className="mt-3 text-sm font-medium">{item.title}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <NewsletterCapture />
    </div>
  );
}
