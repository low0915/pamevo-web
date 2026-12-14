/**
 * Product photographs, renamed from their original numbers to keyword file
 * names (December 2026). Google reads an image's file name as a small signal of
 * what it shows, and "01.jpg" said nothing.
 *
 * Kept as a map, not just applied, because the old URLs are already out there:
 * indexed by Google Images, and sitting in WhatsApp chats as og:image previews.
 * next.config.ts turns every entry into a permanent redirect, so an old link
 * lands on the same photograph instead of a 404.
 *
 * Names follow the product they belong to (see lib/products.ts). Extensions are
 * unchanged: this is a rename, not a re-encode.
 */
export const PRODUCT_IMAGE_RENAMES: Record<string, string> = {
  "/products/01.jpg": "/products/dm106-aluminium-casement-window-malaysia.jpg",
  "/products/02.png": "/products/dm1288-aluminium-fixed-window-malaysia.png",
  "/products/03.jpg": "/products/dm126-aluminium-sunroom-malaysia.jpg",
  "/products/04.jpg": "/products/dm132-aluminium-sliding-window-malaysia.jpg",
  "/products/05-1.jpg": "/products/dm27-slimline-aluminium-panoramic-door-malaysia.jpg",
  "/products/05-2.jpg": "/products/dm27-panoramic-door-floor-track-cutaway.jpg",
  "/products/06.jpg": "/products/dm15-slimline-aluminium-panoramic-window-malaysia.jpg",
  "/products/07.jpg": "/products/dm112-aluminium-window-door-system-malaysia.jpg",
  "/products/08.jpg": "/products/dm122-aluminium-awning-window-malaysia.jpg",
  "/products/09.jpg": "/products/dm105-aluminium-awning-window-malaysia.jpg",
  "/products/10.jpg": "/products/dm122-132-aluminium-side-pressure-sliding-window-malaysia.jpg",
  "/products/11.png": "/products/dm80-aluminium-bifold-door-malaysia.png",
  "/products/12.jpg": "/products/dm30-75-aluminium-sliding-door-malaysia.jpg",
  "/products/13.jpg": "/products/dm16-french-interior-sliding-door-malaysia.jpg",
  "/products/14.jpg": "/products/dm16-french-interior-door-malaysia.jpg",
  "/products/15.jpg": "/products/dm10-interior-sliding-door-malaysia.jpg",
  "/products/16-1.jpeg": "/products/aluminium-clad-wood-casement-window-malaysia.jpeg",
  "/products/16-2.jpeg": "/products/aluminium-clad-wood-sliding-door-malaysia.jpeg",
  "/products/16-3.jpeg": "/products/aluminium-clad-wood-swing-door-malaysia.jpeg",
  "/products/17.jpg": "/products/fortune-deer-aluminium-entry-door-malaysia.jpg",
  "/products/18.jpg": "/products/chasing-light-aluminium-entry-door-malaysia.jpg",
  "/products/19.jpg": "/products/bamboo-rhyme-aluminium-entry-door-malaysia.jpg",
  "/products/20.jpg": "/products/ruyudeshui-aluminium-entry-door-malaysia.jpg",
};
