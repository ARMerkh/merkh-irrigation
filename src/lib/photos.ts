import type { ImageMetadata } from "astro";

// Every image in src/assets/photos/, keyed by file name. site.ts refers to
// photos by file name so it stays free of asset imports.
const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/photos/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);

const byName = new Map(
  Object.entries(files).map(([path, mod]) => [path.split("/").pop()!, mod.default]),
);

export function getPhoto(name: string): ImageMetadata {
  const img = byName.get(name);
  if (!img) {
    throw new Error(
      `Photo "${name}" not found in src/assets/photos/. Available: ${[...byName.keys()].join(", ")}`,
    );
  }
  return img;
}
