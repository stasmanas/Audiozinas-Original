export type ZineWork = {
  slug: string;
  number: string;
  category: string;
  author: string;
  title: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
  blackCover?: boolean;
  gifWidth: number;
  gifPaddingTop?: number;
  gifBell?: boolean;
  soundcloudTrackId: string;
  duration: string;
};

export type ZineCredits = {
  editors: string[];
  design: string;
  developer: string;
  voice: string;
};

export type ZineLabels = {
  appName: string;
  skip: string;
  works: string;
  info: string;
  close: string;
  listen: string;
  backToIllustration: string;
  playerError: string;
  credits: string;
  editors: string;
  design: string;
  developer: string;
  voice: string;
};
