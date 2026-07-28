export default function PlaceholderImage({
  label,
  aspect = "aspect-[4/5]",
  className = "",
}: {
  label: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`${aspect} w-full rounded-2xl border border-dashed border-border bg-gradient-to-br from-accent-soft via-surface to-gold-soft flex items-center justify-center p-6 ${className}`}
    >
      <span className="text-center text-sm font-medium text-muted">
        {label}
        <br />
        <span className="text-xs font-normal">(image placeholder)</span>
      </span>
    </div>
  );
}
