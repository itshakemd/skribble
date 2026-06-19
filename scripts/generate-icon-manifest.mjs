import { readdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const iconRoot = join(repoRoot, "app", "skribble-icons");
const categoryLabels = {
  "analytics-and-data": "Analytics & data",
  "basic-actions": "Basic actions",
  "books-and-education": "Books & education",
  "business-and-finance": "Business & finance",
  communication: "Communication",
  "development-and-programming": "Development & programming",
  "devices-and-technology": "Devices & technology",
  "files-and-folders": "Files & folders",
  "food-and-drink": "Food & drink",
  "health-and-science": "Health & science",
  "home-and-buildings": "Home & buildings",
  "layout-and-design": "Layout & design",
  "maps-and-transportation": "Maps & transportation",
  "media-and-playback": "Media & playback",
  navigation: "Navigation",
  "photography-and-video": "Photography & video",
  "security-and-privacy": "Security & privacy",
  "shopping-and-commerce": "Shopping & commerce",
  "sports-and-games": "Sports & games",
  "status-and-feedback": "Status & feedback",
  "system-and-utility": "System & utility",
  "text-and-formatting": "Text & formatting",
  "time-and-calendar": "Time & calendar",
  "tools-and-construction": "Tools & construction",
  "users-and-accounts": "Users & accounts",
  "weather-and-nature": "Weather & nature",
};

const preferredIcons = [
  "system-and-utility/rocket",
  "photography-and-video/camera",
  "food-and-drink/coffee",
  "media-and-playback/headphones",
  "communication/paper-plane",
  "weather-and-nature/sun",
  "basic-actions/pencil",
  "navigation/home",
  "time-and-calendar/clock",
  "weather-and-nature/leaf",
  "status-and-feedback/heart",
  "files-and-folders/folder",
  "books-and-education/book-open",
  "media-and-playback/music-note",
  "weather-and-nature/umbrella",
  "maps-and-transportation/anchor",
  "communication/mail",
  "photography-and-video/aperture",
];

const records = [];
for (const entry of await readdir(iconRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || !categoryLabels[entry.name]) continue;
  for (const file of await readdir(join(iconRoot, entry.name), { withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith(".svg")) continue;
    const slug = file.name.slice(0, -4);
    records.push({
      key: `${entry.name}/${slug}`,
      slug,
      name: slug.split("-").map((word) => word ? word[0].toUpperCase() + word.slice(1) : word).join(" "),
      category: categoryLabels[entry.name],
      categorySlug: entry.name,
    });
  }
}

const slugCounts = new Map();
for (const item of records) slugCounts.set(item.slug, (slugCounts.get(item.slug) ?? 0) + 1);
for (const item of records) {
  item.id = slugCounts.get(item.slug) > 1 ? `${item.slug}--${item.categorySlug}` : item.slug;
  delete item.key;
}

const rank = new Map(preferredIcons.map((key, index) => [key, index]));
records.sort((a, b) => (rank.get(`${a.categorySlug}/${a.slug}`) ?? 1000) - (rank.get(`${b.categorySlug}/${b.slug}`) ?? 1000)
  || a.category.localeCompare(b.category)
  || a.slug.localeCompare(b.slug));

if (records.length !== 1000) throw new Error(`Expected 1,000 SVG icons; found ${records.length}.`);
await writeFile(join(repoRoot, "app", "icon-manifest.json"), `${JSON.stringify(records, null, 2)}\n`);
console.log(`Wrote ${records.length} icons across ${new Set(records.map((item) => item.category)).size} categories.`);
