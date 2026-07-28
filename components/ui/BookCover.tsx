import Image from "next/image";
import PlaceholderImage from "./PlaceholderImage";

export default function BookCover({
  coverImage,
  coverAlt,
  aspect = "aspect-[3/4]",
  className = "",
  priority = false,
}: {
  coverImage?: string;
  coverAlt: string;
  aspect?: string;
  className?: string;
  priority?: boolean;
}) {
  if (!coverImage) {
    return <PlaceholderImage label={coverAlt} aspect={aspect} className={className} />;
  }

  return (
    <div className={`relative ${aspect} w-full ${className}`}>
      <Image
        src={coverImage}
        alt={coverAlt}
        fill
        sizes="(min-width: 1024px) 320px, 60vw"
        className="object-contain"
        priority={priority}
      />
    </div>
  );
}
