import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import BookCover from "@/components/ui/BookCover";
import AuthorPortrait from "@/components/ui/AuthorPortrait";
import VideoEmbed from "@/components/ui/VideoEmbed";
import DriveVideoEmbed from "@/components/ui/DriveVideoEmbed";
import NewsletterCapture from "@/components/ui/NewsletterCapture";
import { books, getBookBySlug } from "@/content/books";
import { reviews } from "@/content/reviews";
import { getFeaturedMedia, mediaItems } from "@/content/media";
import { videoTestimonials } from "@/content/testimonials";

export default function Home() {
  const featuredMedia = getFeaturedMedia()
    .filter((item) => item.id !== "short-film")
    .slice(0, 2);
  const shortFilm = mediaItems.find((item) => item.id === "short-film");
  const featuredReviews = reviews.slice(0, 3);
  const featuredTestimonial = videoTestimonials[0];
  const testimonialBook = featuredTestimonial
    ? getBookBySlug(featuredTestimonial.bookSlug)
    : undefined;

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[40%] lg:block lg:-translate-x-32 xl:w-[36%] xl:-translate-x-40">
          <Image
            src="/janice-portrait.webp"
            alt="Portrait of Janice E. Holliman"
            fill
            sizes="45vw"
            className="object-cover"
            priority
          />
        </div>
        <Container className="relative py-20 sm:py-28">
          <Reveal className="max-w-xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Author &amp; Survivor
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight">
              Janice E. Holliman writes what survival actually looks like.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted leading-relaxed">
              From a life-altering diagnosis to the loss of her home, Janice has turned
              hardship into honest, faith-rooted stories — a memoir and a collection of
              poems written for anyone still finding their way through.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Read Her Story
              </Link>
              <Link
                href="/books"
                className="inline-flex items-center justify-center rounded-full border border-accent px-6 py-3 text-sm font-semibold text-accent transition-colors hover:bg-accent-soft"
              >
                Explore the Books
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="mt-12 lg:hidden">
            <AuthorPortrait className="max-w-md mx-auto" priority />
          </Reveal>
        </Container>
      </section>

      <section className="py-20 border-t border-border">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-start">
          <Reveal>
            <SectionHeading eyebrow="Her Story" title="A journey of faith and endurance" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="prose-measure space-y-5 text-muted leading-relaxed">
              <p>
                Janice&apos;s story began like so many others — a wedding day full of hope.
                But four years in, life changed course: a Crohn&apos;s disease diagnosis,
                followed by blood clots, an enlarged heart, and diabetes reshaped what
                she thought her future would hold.
              </p>
              <p>
                When surgery came, and later when she lost her home altogether, Janice
                had to answer a question many of us fear: who am I, underneath all of
                this? Her answer became the foundation for both of her books.
              </p>
              <Link href="/about" className="inline-block font-semibold text-accent hover:text-accent-hover">
                Read the full story →
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {shortFilm && (
        <section className="py-20 border-t border-border">
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="Short Film"
                title="I Am a Survivor — the film"
                description="Her memoir, brought to the screen."
                align="center"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 mx-auto max-w-3xl">
                <VideoEmbed youtubeId={shortFilm.youtubeId} title={shortFilm.title} />
                <p className="mt-4 text-center font-display text-lg">{shortFilm.title}</p>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      <section className="py-20 border-t border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Featured Books"
              title="Two stories, one voice"
              description="A memoir of survival and a garden of poems on love, loss, and renewal."
              align="center"
            />
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {books.map((book, i) => (
              <Reveal key={book.slug} delay={i * 0.1}>
                <Link
                  href={`/books/${book.slug}`}
                  data-theme={book.theme}
                  className="group block rounded-2xl border border-border bg-background p-8 transition-shadow hover:shadow-lg"
                >
                  <BookCover
                    coverImage={book.coverImage}
                    coverAlt={book.coverAlt}
                    aspect="aspect-[3/4]"
                    className="max-w-[220px]"
                  />
                  <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
                    {book.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium">{book.title}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{book.hook}</p>
                  <span className="mt-4 inline-block font-semibold text-accent group-hover:text-accent-hover">
                    Learn more →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-t border-border">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Media"
              title="See her tell it firsthand"
              description="Interviews, radio spots, and behind-the-book conversations."
            />
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {featuredMedia.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.1}>
                <VideoEmbed youtubeId={item.youtubeId} title={item.title} />
                <p className="mt-3 font-medium">{item.title}</p>
                <p className="text-sm text-muted">{item.source}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <Link href="/media" className="mt-8 inline-block font-semibold text-accent hover:text-accent-hover">
              See all media →
            </Link>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 border-t border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Reader Voices" title="What readers are saying" align="center" />
          </Reveal>

          {featuredTestimonial && (
            <Reveal delay={0.1}>
              <div className="mt-14 mx-auto max-w-2xl">
                <DriveVideoEmbed
                  fileId={featuredTestimonial.driveFileId}
                  title={featuredTestimonial.title}
                />
                <p className="mt-4 text-center font-display text-lg">
                  A reader shares her thoughts
                  {testimonialBook && <> on <em>{testimonialBook.title}</em></>}
                </p>
              </div>
            </Reveal>
          )}

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {featuredReviews.map((review, i) => (
              <Reveal key={review.title} delay={i * 0.1}>
                <blockquote className="h-full rounded-2xl border border-border bg-background p-6">
                  <p className="font-display text-lg font-medium">&ldquo;{review.title}&rdquo;</p>
                  <footer className="mt-3 text-sm text-muted">
                    — {review.reviewer}, Amazon review
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <NewsletterCapture />
    </>
  );
}
