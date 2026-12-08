import type { ReactNode, SVGProps } from "react";

export type LandingIconName =
  | "bag"
  | "book"
  | "check"
  | "heart"
  | "home"
  | "laptop"
  | "location"
  | "message"
  | "search"
  | "shield"
  | "shirt"
  | "shoe"
  | "sparkles"
  | "store"
  | "users"
  | "watch"
  | "arrow";

type IconProps = SVGProps<SVGSVGElement> & { name: LandingIconName };

const paths: Record<LandingIconName, ReactNode> = {
  bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /><path d="M9 13c.5 1.1 1.4 1.7 3 1.7s2.5-.6 3-1.7" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" /><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M9 3v11" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  heart: <path d="M20.8 8.8c0 4.2-8.8 10.1-8.8 10.1S3.2 13 3.2 8.8A4.3 4.3 0 0 1 12 6.5a4.3 4.3 0 0 1 8.8 2.3Z" />,
  home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" /></>,
  laptop: <><rect x="5" y="4" width="14" height="12" rx="1.5" /><path d="M2 20h20l-2-4H4l-2 4Z" /></>,
  location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  message: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.8L4 20l1.6-4.1a7.5 7.5 0 1 1 14.4-4.4Z" />,
  search: <><circle cx="10.8" cy="10.8" r="7.3" /><path d="m16.2 16.2 5 5" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  shirt: <path d="m8 4 4 2 4-2 5 4-3 4-2-1v10H8V11l-2 1-3-4 5-4Z" />,
  shoe: <><path d="M4 5c2 0 3 2 3 5v4l5 2 2-6c2 1 3 4 3 7v2H4a2 2 0 0 1-2-2v-2c0-2 1-3 3-4V5Z" /><path d="M5 15h14" /></>,
  sparkles: <><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16ZM5 2l.7 2.3L8 5l-2.3.7L5 8l-.7-2.3L2 5l2.3-.7L5 2Z" /></>,
  store: <><path d="M3 10h18M5 10v10h14V10M4 10l2-6h12l2 6" /><path d="M9 20v-6h6v6" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  watch: <><rect x="7" y="6" width="10" height="12" rx="4" /><path d="m9 2 1 4m4-4-1 4m-4 12-1 4m5-4 1 4" /><circle cx="12" cy="12" r="1" /></>,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
};

export function LandingIcon({ name, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
