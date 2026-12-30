/** Pixel size of each case-study image and video poster, so the page can keep
 *  its place while it loads. A test compares this list with the files. */
export const MEDIA_SIZE: Record<string, readonly [width: number, height: number]> = {
  "/work/apartment-finder/alert.png": [1170, 1992],
  "/work/apartment-finder/card-map.png": [1545, 1035],
  "/work/apartment-finder/map-phone.png": [1170, 2160],
  "/work/apartment-finder/map.png": [1600, 1000],
  "/work/apartment-finder/summary.png": [1170, 1992],
  "/work/bookkeeping-agent/card.png": [1040, 728],
  "/work/bookkeeping-agent/documents-phone.png": [1287, 1434],
  "/work/bookkeeping-agent/documents.png": [1600, 1000],
  "/work/bookkeeping-agent/overview-phone.png": [1170, 1254],
  "/work/bookkeeping-agent/overview.png": [1600, 1000],
  "/work/bookkeeping-agent/packages-phone.png": [1170, 1278],
  "/work/bookkeeping-agent/packages.png": [1600, 600],
  "/work/brain/card.png": [1230, 820],
  "/work/brain/graph-phone.png": [920, 1040],
  "/work/brain/graph.png": [2000, 1400],
  "/work/brain/note-phone.png": [840, 1504],
  "/work/brain/note.png": [1520, 1352],
  "/work/brain/proposal-phone.png": [840, 2036],
  "/work/brain/proposal.png": [1520, 1808],
  "/work/dani/decision.png": [1170, 1992],
  "/work/dani/home.png": [1170, 1992],
  "/work/dani/tasks.png": [1170, 1992],
  "/work/shopping-agent/cart.png": [1170, 1992],
  "/work/shopping-agent/label.png": [1170, 1992],
  "/work/shopping-agent/price.png": [1170, 1992],
  "/work/stayyoung-platform/ai-funnel-editor.png": [1600, 1000],
  "/work/stayyoung-platform/automation-builder.png": [1600, 1000],
  "/work/stayyoung-platform/card-recovery.png": [920, 616],
  "/work/stayyoung-platform/fleet.png": [1600, 1000],
  "/work/stayyoung-platform/launcher.png": [1600, 1000],
  "/work/stayyoung-platform/platform-tour-v2-poster.png": [1280, 800],
  "/work/stayyoung-platform/recovery.png": [1600, 868],
  "/work/stayyoung/challenges-v2.png": [1170, 1992],
  "/work/stayyoung/home-v2.png": [1170, 1992],
  "/work/stayyoung/library-v2.png": [1170, 1992],
  "/work/stayyoung/recipes-v2.png": [1170, 1992],
  "/work/stayyoung/tovi-loop-poster.png": [780, 1188],
  "/work/stayyoung/tovi-v2.png": [1170, 1992],
};

/** `width` and `height` attributes for an image; the CSS still sets its size. */
export function sizeAttrs(src: string) {
  const [width, height] = MEDIA_SIZE[src] ?? [];
  return { width, height };
}
