export type Review = {
  title: string;
  reviewer: string;
  bookSlug: string;
  source: "Amazon";
};

export const reviews: Review[] = [
  {
    title: "Inspirational and moving",
    reviewer: "GM Reads",
    bookSlug: "i-am-a-survivor",
    source: "Amazon",
  },
  {
    title: "Exceptional survival memoir",
    reviewer: "Piaras",
    bookSlug: "i-am-a-survivor",
    source: "Amazon",
  },
  {
    title: "Inspiration and perseverance",
    reviewer: "Phil Bolos",
    bookSlug: "i-am-a-survivor",
    source: "Amazon",
  },
  {
    title: "Timeless struggle summed up",
    reviewer: "AliReads",
    bookSlug: "i-am-a-survivor",
    source: "Amazon",
  },
];

export function getReviewsByBook(slug: string): Review[] {
  return reviews.filter((review) => review.bookSlug === slug);
}
