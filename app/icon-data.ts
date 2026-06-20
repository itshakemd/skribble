import manifest from "./icon-manifest.json";

export type IconLayer = {
  src: string;
  containerInset?: string;
  imageInset?: string;
  intrinsicSize?: readonly [number, number];
};

export type IconDefinition = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  layers: IconLayer[];
};

export const icons: IconDefinition[] = manifest.map((item) => ({
  ...item,
  layers: [{ src: `/api/icons/${item.categorySlug}/${item.slug}`, intrinsicSize: [128, 128] }],
}));

const categoryOrder = [
  "Navigation",
  "Basic actions",
  "Communication",
  "Weather & nature",
  "Analytics & data",
  "Books & education",
  "Business & finance",
  "Development & programming",
  "Devices & technology",
  "Files & folders",
  "Food & drink",
  "Health & science",
  "Home & buildings",
  "Layout & design",
  "Maps & transportation",
  "Media & playback",
  "Photography & video",
  "Security & privacy",
  "Shopping & commerce",
  "Sports & games",
  "Status & feedback",
  "System & utility",
  "Text & formatting",
  "Time & calendar",
  "Tools & construction",
  "Users & accounts",
];

export const iconCategories = ["All icons", ...categoryOrder];

