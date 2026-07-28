import BuyButton from "./BuyButton";
import type { PricingTier } from "@/content/books";

export default function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div>
        <h3 className="font-display text-xl font-medium">{tier.format}</h3>
        <p className="mt-2 text-2xl font-semibold text-accent">{tier.price}</p>
        {tier.detail && (
          <p className="mt-2 text-sm text-muted leading-relaxed">{tier.detail}</p>
        )}
        <p className="mt-1 text-xs uppercase tracking-wide text-muted">
          via {tier.retailer}
        </p>
      </div>
      <BuyButton href={tier.url} label={`Get the ${tier.format}`} className="mt-6 w-full" />
    </div>
  );
}
