export type PricingTier = {
  format: string;
  price: string;
  detail?: string;
  url: string;
  retailer: string;
};

export type Retailer = {
  name: string;
  url: string;
};

export type Book = {
  slug: string;
  theme: "survivor" | "roses";
  title: string;
  subtitle: string;
  tagline: string;
  hook: string;
  identifier: string;
  identifierLabel: string;
  description: string[];
  coverAlt: string;
  coverImage?: string;
  pricing: PricingTier[];
  retailers?: Retailer[];
  contentsLabel: string;
  contents: string[];
  extra?: {
    label: string;
    items: string[];
  };
};

export const books: Book[] = [
  {
    slug: "i-am-a-survivor",
    theme: "survivor",
    title: "I Am A Survivor",
    subtitle: "A Memoir",
    tagline: "A life interrupted — and reclaimed.",
    hook: "One woman's honest account of surviving illness, loss, and rebuilding from the ground up.",
    identifier: "1956480226",
    identifierLabel: "ASIN",
    description: [
      "I Am A Survivor is Janice E. Holliman's memoir of the years that tested her — from the joy of her wedding day through a diagnosis and surgery that changed everything, to the loss of her home and the long climb back to herself.",
      "It is a book about what survival actually looks like: not a single triumphant moment, but a series of decisions to keep going, told with unflinching honesty and quiet faith.",
    ],
    coverAlt: "Cover of I Am A Survivor by Janice E. Holliman",
    coverImage: "/i-am-a-survivor-cover.png",
    pricing: [
      {
        format: "Audiobook",
        price: "$17.46",
        detail: "7h 21m · narrated by Blossom Mary Hall & Diontae Black",
        url: "https://www.amazon.com/dp/1956480226",
        retailer: "Audible / Amazon",
      },
      {
        format: "Kindle",
        price: "$3.99",
        detail: "333 pages",
        url: "https://www.amazon.com/dp/1956480226",
        retailer: "Amazon Kindle",
      },
      {
        format: "Paperback",
        price: "$38.99",
        detail: "ISBN-10 196190893X · 8.5 × 0.9 × 11 in",
        url: "https://buy.stripe.com/dR69BA2QR0jLbba8wz",
        retailer: "Stripe",
      },
      {
        format: "Hardcover",
        price: "$45.00",
        detail: "ISBN-10 1961908921 · 8.5 × 1.06 × 11 in",
        url: "https://buy.stripe.com/3csaFEcrrgiJ0ww002",
        retailer: "Stripe",
      },
    ],
    contentsLabel: "Chapters",
    contents: [
      "The Beginning On Our Wedding Day",
      "Four Years Later",
      "Life Was Changed With A Bigger Joy",
      "When It Came Time For My Surgery",
      "Who Are You?",
      "Surviving The Loss Of Our Home",
      "Let's Get To Know Why I Say I Am A Survivor",
    ],
    extra: {
      label: "Poems Inside",
      items: ["Joy", "Endurance", "Love", "Faith", "Hope"],
    },
  },
  {
    slug: "my-garden-of-roses",
    theme: "roses",
    title: "My Garden of Roses",
    subtitle: "A Book of Poems",
    tagline: "Every rose has its season.",
    hook: "A poetry collection about love, loss, self-discovery, and renewal.",
    identifier: "9781965463109",
    identifierLabel: "ISBN",
    description: [
      "My Garden of Roses gathers Janice E. Holliman's poems on the seasons of a woman's life — love found and lost, the work of knowing yourself, and the quiet renewal that follows grief.",
      "Each poem is a bloom in its own right, tender and direct, written for readers who are tending their own garden through hard seasons.",
    ],
    coverAlt: "Cover of My Garden of Roses by Janice E. Holliman",
    coverImage: "/my-garden-of-roses-cover.png",
    pricing: [
      {
        format: "eBook",
        price: "$0.99",
        detail: "Amazon Kindle · B0CWNDWSK2",
        url: "https://www.amazon.com/dp/B0CWNDWSK2",
        retailer: "Amazon Kindle",
      },
      {
        format: "Paperback",
        price: "$25.00",
        url: "https://buy.stripe.com/dR66pofDD7MddjieUZ",
        retailer: "Stripe",
      },
      {
        format: "Hardcover",
        price: "$38.99",
        url: "https://buy.stripe.com/4gw6poezz8Qh9327sw",
        retailer: "Stripe",
      },
    ],
    retailers: [
      { name: "Amazon", url: "https://www.amazon.com/dp/B0CWNDWSK2" },
      {
        name: "Barnes & Noble",
        url: "https://www.barnesandnoble.com/s/9781965463109",
      },
      {
        name: "Waterstones",
        url: "https://www.waterstones.com/books/search/term/9781965463109",
      },
    ],
    contentsLabel: "Contents",
    contents: [
      "Knowing Myself, Knowing My How, And My Why",
      "Losing Weight Puts Me On A Natural High",
      "The Joy of Knowing You Were Meant To Be",
      "Having More Babies Was Not In My Future",
      "Who Are You?",
      "Thank You For Sharing",
    ],
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}
