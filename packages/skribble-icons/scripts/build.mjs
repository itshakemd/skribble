import { readdir, readFile, rm, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "@svgr/core";
import jsx from "@svgr/plugin-jsx";
import svgo from "@svgr/plugin-svgo";

const packageDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoDir = path.resolve(packageDir, "../..");
const svgDir = path.join(repoDir, "app", "skribble-icons");
const generatedDir = path.join(packageDir, ".generated", "src");
const distDir = path.join(packageDir, "dist");

const toPascalCase = (value) =>
  value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");

async function listSvgFiles(directory, base = directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await listSvgFiles(absolute, base)));
    else if (entry.isFile() && entry.name.endsWith(".svg")) {
      files.push(path.relative(base, absolute).split(path.sep).join("/"));
    }
  }

  return files;
}

const svgFiles = (await listSvgFiles(svgDir)).sort();
if (svgFiles.length === 0) throw new Error(`No SVG icons found in ${svgDir}`);

const icons = svgFiles.map((file) => {
  const [category, filename] = file.split("/");
  const slug = filename.replace(/\.svg$/, "");
  return { category, slug, file, name: `${toPascalCase(slug)}Icon` };
});

const nameCounts = new Map();
for (const icon of icons) nameCounts.set(icon.name, (nameCounts.get(icon.name) ?? 0) + 1);
for (const icon of icons) {
  if (nameCounts.get(icon.name) > 1) {
    icon.name = `${toPascalCase(icon.category)}${icon.name}`;
  }
}

await rm(generatedDir, { recursive: true, force: true });
await rm(distDir, { recursive: true, force: true });
await mkdir(generatedDir, { recursive: true });

const categoryExports = new Map();
for (const icon of icons) {
  const componentName = icon.name;
  const componentPath = path.join(generatedDir, "icons", icon.category, `${icon.slug}.tsx`);
  await mkdir(path.dirname(componentPath), { recursive: true });
  const svg = await readFile(path.join(svgDir, ...icon.file.split("/")), "utf8");
  const component = await transform(
    svg,
    {
      typescript: true,
      ref: true,
      titleProp: true,
      memo: false,
      replaceAttrValues: {
        "#221F1F": "currentColor",
        "#231F20": "currentColor",
        "#232020": "currentColor",
        "#242021": "currentColor",
        black: "currentColor",
      },
      plugins: [svgo, jsx],
      svgoConfig: {
        plugins: [
          "preset-default",
          { name: "prefixIds", params: { prefix: componentName } },
          { name: "removeViewBox", active: false },
        ],
      },
    },
    { componentName },
  );
  await writeFile(componentPath, component);

  const categoryItems = categoryExports.get(icon.category) ?? [];
  categoryItems.push(icon);
  categoryExports.set(icon.category, categoryItems);
}

const exportPath = (icon) => `./icons/${icon.category}/${icon.slug}.js`;
const rootExports = icons
  .map((icon) => `export { default as ${icon.name} } from "${exportPath(icon)}";`)
  .join("\n");
await writeFile(path.join(generatedDir, "index.tsx"), `${rootExports}\n`);

const categoriesIndex = [];
for (const [category, categoryIcons] of categoryExports) {
  const exports = categoryIcons
    .map((icon) => `export { default as ${icon.name} } from "../icons/${category}/${icon.slug}.js";`)
    .join("\n");
  const categoryPath = path.join(generatedDir, "categories", `${category}.tsx`);
  await mkdir(path.dirname(categoryPath), { recursive: true });
  await writeFile(categoryPath, `${exports}\n`);
  categoriesIndex.push(`export * from "./${category}.js";`);
}

const categoriesIndexPath = path.join(generatedDir, "categories", "index.tsx");
await writeFile(categoriesIndexPath, `${categoriesIndex.join("\n")}\n`);
console.log(`Generated ${icons.length} typed icon components from app/skribble-icons.`);
