export type Review = {
  id: string;
  title: string;
  body: string[];
  rating?: number;
  author: string;
  authorUrl?: string;
  avatar?: string;
  verified: boolean;
  date: string;
  source: string;
  sourceUrl?: string;
};

export const reviews: Review[] = [
  {
    id: 'sample-review-1',
    title: 'Replace this with a real review title',
    body: [
      'This is sample text. Paste the full review body here, one paragraph per array entry.',
      'Keep the wording exactly as the reviewer wrote it and link to the original below.',
    ],
    rating: 5,
    author: 'Sample Reviewer',
    verified: true,
    date: '2026-01-15',
    source: 'Review site',
    sourceUrl: 'https://example.com/reviews/1',
  },
  {
    id: 'sample-review-2',
    title: 'A shorter sample review',
    body: ['One paragraph is fine too. Delete these samples once you add your own reviews.'],
    rating: 4,
    author: 'Another Reviewer',
    verified: false,
    date: '2026-01-10',
    source: 'Review site',
    sourceUrl: 'https://example.com/reviews/2',
  },
  {
    id: 'sample-review-3',
    title: 'A write-up without a star rating',
    body: [
      'Blog posts and social media write-ups often have no rating. Leave out the rating field and the card shows the source name instead.',
    ],
    author: 'Blog Author',
    verified: false,
    date: '2026-01-05',
    source: 'Blog',
    sourceUrl: 'https://example.com/blog/post',
  },
];
