import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { MEDIA_SIZE } from "./media-size";
import { publishedProjects } from "./projects";

const used = publishedProjects.flatMap((p) => [
  p.preview?.poster,
  p.cardImage?.src,
  ...(p.cardShots ?? []).map((s) => s.src),
  ...p.screenshots.filter((s) => s.ready).flatMap((s) => [s.src, s.phoneSrc]),
]);

// A wrong or missing size makes the text below jump when the image arrives.
it.each([...new Set(used.filter((s) => s !== undefined))])("%s has its real size listed", (src) => {
  const png = readFileSync(`public${src}`);
  expect(MEDIA_SIZE[src]).toEqual([png.readUInt32BE(16), png.readUInt32BE(20)]);
});
