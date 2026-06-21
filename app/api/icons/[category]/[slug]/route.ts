import { readFile } from "node:fs/promises";
import { join } from "node:path";

const safeSegment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function GET(_request: Request, context: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await context.params;
  if (!safeSegment.test(category) || !safeSegment.test(slug)) return new Response("Not found", { status: 404 });

  try {
    const svg = await readFile(join(process.cwd(), "app", "skribble-icons", category, `${slug}.svg`), "utf8");
    return new Response(svg, {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
