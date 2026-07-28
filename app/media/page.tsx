import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import MediaGallery from "@/components/media/MediaGallery";

export const metadata: Metadata = {
  title: "Media & Press",
  description:
    "Watch Janice E. Holliman's book trailer, podcast appearances, and TV interviews about I Am A Survivor.",
  alternates: { canonical: "/media" },
};

export default function MediaPage() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Press & Media"
            title="Janice, in her own words"
            description="Book trailers, podcast conversations, and TV interviews."
            align="center"
          />
        </Reveal>
        <div className="mt-14">
          <MediaGallery />
        </div>
      </Container>
    </section>
  );
}
