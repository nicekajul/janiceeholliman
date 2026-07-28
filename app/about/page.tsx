import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import AuthorPortrait from "@/components/ui/AuthorPortrait";

export const metadata: Metadata = {
  title: "About Janice E. Holliman",
  description:
    "The full story of author Janice E. Holliman — Crohn's disease, blood clots, an enlarged heart, diabetes, the loss of her home, and the faith that carried her through.",
  alternates: { canonical: "/about" },
};

const timeline = [
  {
    year: "The Wedding",
    text: "Janice's story begins on her wedding day — full of hope for the life ahead.",
  },
  {
    year: "The Diagnosis",
    text: "Four years later, everything changed with a Crohn's disease diagnosis, followed by blood clots, an enlarged heart, and diabetes.",
  },
  {
    year: "The Surgery",
    text: "Major surgery forced Janice to confront her illness head-on, and to ask who she was underneath it.",
  },
  {
    year: "The Loss",
    text: "Janice survived the loss of her own home — rebuilding her life while still managing chronic illness.",
  },
  {
    year: "The Survivor",
    text: "Out of every chapter came a decision: to keep going, in faith, and to write it down so others could too.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block lg:-translate-x-20 xl:w-[42%] xl:-translate-x-28">
          <Image
            src="/janice-portrait.webp"
            alt="Portrait of Janice E. Holliman"
            fill
            sizes="45vw"
            className="object-cover"
            priority
          />
        </div>
        <Container className="relative py-20 sm:py-24">
          <Reveal className="max-w-xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Her Story
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight tracking-tight">
              Faith, hope, and endurance — lived, not just written about.
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="mt-12 lg:hidden">
            <AuthorPortrait className="max-w-md mx-auto" priority />
          </Reveal>
        </Container>
      </section>

      <section className="py-16 border-t border-border">
        <Container>
          <Reveal>
            <div className="prose-measure mx-auto space-y-6 text-lg text-muted leading-relaxed">
              <p>
                Janice E. Holliman&apos;s story starts, like many good stories do, with a
                wedding. She married with the kind of hope that doesn&apos;t yet know what
                it will be asked to carry. Four years in, that hope was tested: a
                diagnosis of Crohn&apos;s disease arrived, and with it, a cascade of
                complications — blood clots, an enlarged heart, and diabetes.
              </p>
              <p>
                Surgery followed, and with it, a question Janice couldn&apos;t avoid: who
                are you, when illness takes the parts of your life you thought defined
                you? She had to find an answer while still living inside the question —
                and then, without warning, she also survived the loss of her own home.
              </p>
              <p>
                What emerged from those years was not a tidy recovery story, but
                something more honest: a woman who kept choosing faith, kept choosing
                hope, and kept choosing to endure, one day at a time. <em>I Am A
                Survivor</em> is the memoir of those years. <em>My Garden of Roses</em>{" "}
                is the poetry that grew alongside them — on love, loss, self-discovery,
                and renewal.
              </p>
              <p>
                Today, Janice writes so that readers facing their own diagnoses, losses,
                or seasons of doubt know they are not alone — and that survival, however
                unglamorous, is still a kind of victory.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 border-t border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="The Journey" title="A timeline of resilience" align="center" />
          </Reveal>
          <div className="mt-14 mx-auto max-w-2xl">
            <ol className="relative border-l border-border pl-8 space-y-10">
              {timeline.map((item, i) => (
                <li key={item.year} className="relative">
                  <Reveal delay={i * 0.08}>
                    <span className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
                    <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                      {item.year}
                    </p>
                    <p className="mt-1 text-muted leading-relaxed">{item.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="py-20 border-t border-border text-center">
        <Container>
          <Reveal>
            <h2 className="font-display text-3xl font-medium">
              Read the books that carry her story
            </h2>
            <div className="mt-8">
              <Link
                href="/books"
                className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Explore the Books
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
