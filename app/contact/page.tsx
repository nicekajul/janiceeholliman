import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";
import { author } from "@/content/author";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with author Janice E. Holliman.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="grid gap-16 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <SectionHeading eyebrow="Contact" title="Let's connect" description="Questions about the books, events, or media requests — reach out below." />
          <div className="mt-10">
            <ContactForm />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-2xl border border-border bg-surface p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">Address</p>
            <a
              href={author.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-muted hover:text-accent"
            >
              {author.address.full}
            </a>

            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-muted">Phone</p>
            <a href={`tel:${author.phone.replace(/[^\d+]/g, "")}`} className="mt-2 block text-muted hover:text-accent">
              {author.phone}
            </a>

            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-muted">Socials</p>
            <ul className="mt-2 space-y-2">
              <li>
                <a href={author.social.facebookAuthor} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
                  Facebook
                </a>
              </li>
              <li>
                <a href={author.social.youtube} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
                  YouTube
                </a>
              </li>
              <li>
                <a href={author.social.amazon} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
                  Amazon Author Page
                </a>
              </li>
            </ul>

            <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-border">
              <iframe
                title="Map to 239 Richmond Dr, Hiram, GA 30141"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=239+Richmond+Dr,+Hiram,+GA+30141&output=embed"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
