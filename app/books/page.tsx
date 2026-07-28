import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import BookCover from "@/components/ui/BookCover";
import { books } from "@/content/books";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Explore I Am A Survivor, a memoir of resilience, and My Garden of Roses, a collection of poems on love, loss, and renewal, by Janice E. Holliman.",
  alternates: { canonical: "/books" },
};

export default function BooksPage() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The Books"
            title="Two stories, one voice"
            description="Each book stands on its own, carrying its own tone and themes — together they trace the full arc of Janice's journey."
            align="center"
          />
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          {books.map((book, i) => (
            <Reveal key={book.slug} delay={i * 0.12}>
              <article
                data-theme={book.theme}
                className="flex h-full flex-col rounded-3xl border border-border bg-surface p-8"
              >
                <BookCover
                  coverImage={book.coverImage}
                  coverAlt={book.coverAlt}
                  aspect="aspect-[3/4]"
                  className="max-w-[240px] mx-auto"
                />
                <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent text-center">
                  {book.subtitle}
                </p>
                <h2 className="mt-1 font-display text-2xl font-medium text-center">
                  {book.title}
                </h2>
                <p className="mt-3 text-muted leading-relaxed text-center">{book.hook}</p>
                <Link
                  href={`/books/${book.slug}`}
                  className="mt-6 inline-flex items-center justify-center self-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Learn More
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
