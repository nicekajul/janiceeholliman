import Link from "next/link";
import Container from "@/components/ui/Container";
import { author } from "@/content/author";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-medium">{author.name}</p>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {author.shortBio}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">
              Contact
            </p>
            <address className="mt-2 not-italic text-sm text-muted leading-relaxed">
              <a
                href={author.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                {author.address.full}
              </a>
              <br />
              <a href={`tel:${author.phone.replace(/[^\d+]/g, "")}`} className="hover:text-accent">
                {author.phone}
              </a>
            </address>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">
              Connect
            </p>
            <ul className="mt-2 space-y-2 text-sm">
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
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {author.name}. Published by {author.publisher}.
          </p>
          <Link href="/contact" className="hover:text-accent">
            Get in touch
          </Link>
        </div>
      </Container>
    </footer>
  );
}
