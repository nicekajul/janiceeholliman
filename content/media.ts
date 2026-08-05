export type MediaCategory =
  | "Book Trailer"
  | "Short Film"
  | "Podcasts"
  | "TV Interviews"
  | "About The Book";

export type MediaItem = {
  id: string;
  youtubeId: string;
  title: string;
  category: MediaCategory;
  source: string;
  bookSlug?: string;
  featured?: boolean;
};

export const mediaItems: MediaItem[] = [
  {
    id: "short-film",
    youtubeId: "lhSbroNP9rM",
    title: "I Am a Survivor – An Inspirational Short Film",
    category: "Short Film",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
    featured: true,
  },
  {
    id: "trailer-1",
    youtubeId: "Irr_U-9T5fU",
    title: "I Am A Survivor — Book Trailer",
    category: "Book Trailer",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
    featured: true,
  },
  {
    id: "trailer-2",
    youtubeId: "dkxiTpwm0hs",
    title: "I Am A Survivor — Book Trailer (Extended)",
    category: "Book Trailer",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "carnes-spotlight",
    youtubeId: "uI6by5Op824",
    title: "Author Spotlight with Dr. Larry Carnes",
    category: "Podcasts",
    source: "Dr. Larry Carnes",
    bookSlug: "i-am-a-survivor",
    featured: true,
  },
  {
    id: "logan-crawford",
    youtubeId: "5zydVNTYVck",
    title: "Spotlight TV with Logan Crawford",
    category: "TV Interviews",
    source: "Spotlight TV",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "dream-chasers-radio",
    youtubeId: "AAgSfZ8rWiU",
    title: "Dream Chasers Radio",
    category: "Podcasts",
    source: "Dream Chasers Radio",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "reading-the-room",
    youtubeId: "VPaorlrkRrI",
    title: "Reading The Room",
    category: "Podcasts",
    source: "Reading The Room",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "about-the-book-1",
    youtubeId: "aYVoMfTNNOQ",
    title: "About The Book, Part 1",
    category: "About The Book",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "about-the-book-2",
    youtubeId: "2TOJOMPayDY",
    title: "About The Book, Part 2",
    category: "About The Book",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "about-the-book-3",
    youtubeId: "cS0R-5MY2mE",
    title: "About The Book, Part 3",
    category: "About The Book",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "about-the-book-4",
    youtubeId: "gZPK3nTp6IQ",
    title: "About The Book, Part 4",
    category: "About The Book",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "about-the-book-5",
    youtubeId: "Jsn3wMvntb8",
    title: "About The Book, Part 5",
    category: "About The Book",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "about-the-book-6",
    youtubeId: "gOw0oC5Ekso",
    title: "About The Book, Part 6",
    category: "About The Book",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
  },
  {
    id: "about-the-book-7",
    youtubeId: "r-EZ9X8pODI",
    title: "About The Book, Part 7",
    category: "About The Book",
    source: "YouTube",
    bookSlug: "i-am-a-survivor",
  },
];

export const mediaCategories: MediaCategory[] = [
  "Book Trailer",
  "Short Film",
  "Podcasts",
  "TV Interviews",
  "About The Book",
];

export function getFeaturedMedia(): MediaItem[] {
  return mediaItems.filter((item) => item.featured);
}

export function getMediaByBook(slug: string): MediaItem[] {
  return mediaItems.filter((item) => item.bookSlug === slug);
}
