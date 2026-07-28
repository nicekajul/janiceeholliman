import Link from "next/link";

type BuyButtonProps = {
  href: string;
  label?: string;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function BuyButton({
  href,
  label = "Buy Now",
  variant = "primary",
  className = "",
}: BuyButtonProps) {
  const isExternal = href.startsWith("http");
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-hover"
      : "border border-accent text-accent hover:bg-accent-soft";

  return (
    <Link
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {label}
    </Link>
  );
}
