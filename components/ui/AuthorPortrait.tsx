import Image from "next/image";

export default function AuthorPortrait({
  aspect = "aspect-[4/5]",
  className = "",
  priority = false,
}: {
  aspect?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative ${aspect} w-full overflow-hidden rounded-2xl ${className}`}>
      <Image
        src="/janice-portrait.webp"
        alt="Portrait of Janice E. Holliman"
        fill
        sizes="(min-width: 1024px) 480px, 90vw"
        className="object-cover"
        priority={priority}
      />
    </div>
  );
}
