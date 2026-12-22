// One place for every outside link used across the site.
// An empty href hides that link everywhere until it is filled in.

export const WHATSAPP_URL = "https://wa.me/971543354066";
export const PHONE_DISPLAY = "04 431 8050";
export const PHONE_HREF = "tel:044318050";

// Shop 1, Marina View Tower A, Dubai Marina (same point as RestaurantSchema)
export const SHOP_LAT = 25.078995719277618;
export const SHOP_LNG = 55.14247747540711;
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${SHOP_LAT},${SHOP_LNG}&z=17&output=embed`;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${SHOP_LAT},${SHOP_LNG}`;

export type Platform = { name: string; href: string; bg: string; fg: string };

export const DELIVERY_PLATFORMS: Platform[] = [
  { name: "Talabat", href: "https://www.talabat.com/uae/restaurant/612274/kebabs-crib?aid=1272", bg: "#FF5A00", fg: "#FFFFFF" },
  { name: "Careem", href: "", bg: "#00BB72", fg: "#FFFFFF" },
  { name: "Deliveroo", href: "https://deliveroo.ae/menu/dubai/marina/kebabs-crib?utm_campaign=organic&utm_medium=referrer&utm_source=menu_share", bg: "#00CCBC", fg: "#FFFFFF" },
  { name: "Noon", href: "https://food.noon.com/uae-en/outlet/KBBSCR2LUQ/", bg: "#FEEE00", fg: "#404040" },
  { name: "Keeta", href: "https://url-eu.mykeeta.com/JzHpPofz", bg: "#FFD100", fg: "#1A1A1A" },
].filter((p) => p.href);

export const SOCIALS = {
  instagram: "https://www.instagram.com/kebabscrib",
  facebook: "https://www.facebook.com/Kebabscrib/",
  tiktok: "",
};
