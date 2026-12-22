import type { Metadata } from "next";
import { FaWhatsapp, FaPhone, FaArrowRight } from "react-icons/fa";
import LocationStrip from "@components/Home/LocationStrip";
import Image from "next/image";
import Link from "next/link";
import { DELIVERY_PLATFORMS, WHATSAPP_URL, PHONE_DISPLAY, PHONE_HREF, type Platform } from "@lib/links";

export const metadata: Metadata = {
  title: "Order Delivery | Kebab's Crib Dubai Marina",
  description: "Order Kebab's Crib for delivery in Dubai Marina — direct on WhatsApp or on Talabat, Deliveroo, Careem, Noon and Keeta. Fresh French kebabs, tacos and baguettes, open till late.",
};

// Green Poulet Fromage, requested at full width and best quality
const HERO_IMG =
  "https://res.cloudinary.com/dpqto9jrm/image/upload/w_2400,q_auto:best,f_auto/v1745681352/Poulet_Fromage_zjzobp.jpg";
const HERO_STYLE = {
  backgroundImage: `linear-gradient(90deg, rgba(10,30,20,0.72) 0%, rgba(10,30,20,0.45) 40%, rgba(10,30,20,0) 75%), url('${HERO_IMG}')`,
  backgroundSize: "cover",
  backgroundPosition: "center 60%",
};
const TEXT_SHADOW = { textShadow: "0 2px 12px rgba(0,0,0,0.45)" };

const TILE =
  "group relative flex overflow-hidden rounded-3xl shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-KC_GREEN/40";

const FOOD = [
  { name: "Medium French Taco", img: "https://res.cloudinary.com/dpqto9jrm/image/upload/w_1200,q_auto,f_auto/v1745680051/Medium_French_Taco_e1yjcj.jpg" },
  { name: "Merguez", img: "https://res.cloudinary.com/dpqto9jrm/image/upload/w_1400,q_auto,f_auto/v1745681351/Merguez_zhoplk.jpg" },
  { name: "Mix Kebab", img: "https://res.cloudinary.com/dpqto9jrm/image/upload/w_1400,q_auto,f_auto/v1745680051/Mix_Kebab_jgizht.jpg" },
];

const byName = (name: string) => DELIVERY_PLATFORMS.find((p) => p.name === name);

function OrderChip({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wide font-parkinsans transition ${
        dark ? "bg-black/10 group-hover:bg-black/15" : "bg-white/20 group-hover:bg-white/30"
      }`}
    >
      {label} <FaArrowRight className="text-[10px] transition group-hover:translate-x-0.5" />
    </span>
  );
}

function tile(p: Platform | undefined, extra = "") {
  if (!p) return null;
  const dark = p.fg !== "#FFFFFF";
  return (
    <a
      key={p.name}
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on ${p.name}`}
      className={`${TILE} ${extra} flex-col items-center justify-center p-5`}
      style={{ backgroundColor: p.bg, color: p.fg }}
    >
      <span className="relative h-12 w-[80%] sm:h-16 lg:h-20">
        <Image src={p.logo} alt={p.name} fill unoptimized={p.logo.endsWith(".svg")} sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain" />
      </span>
      <span className="absolute bottom-3 sm:bottom-4 opacity-0 translate-y-1 transition group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 hidden sm:block">
        <OrderChip label="Order now" dark={dark} />
      </span>
    </a>
  );
}

function photo(f: { name: string; img: string }, extra = "") {
  return (
    <Link key={f.name} href="/menu" aria-label={`See ${f.name} on our menu`} className={`${TILE} ${extra}`}>
      <Image src={f.img} alt={f.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
      <span className="absolute bottom-4 left-5 font-parkinsans text-white">
        <span className="block text-[11px] uppercase tracking-[0.25em] text-white/80">On the menu</span>
        <span className="block text-lg sm:text-2xl font-bold">{f.name}</span>
      </span>
    </Link>
  );
}

export default function DeliveryPage() {
  return (
    <main className="bg-textured-eggshell min-h-screen pt-24 md:pt-32">
      {/* Hero */}
      <div className="relative h-[440px] sm:h-[520px] flex items-center px-8 sm:px-16 lg:px-24" style={HERO_STYLE}>
        <div className="max-w-lg" style={TEXT_SHADOW}>
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-white/90 font-parkinsans font-medium mb-2">Order from anywhere</p>
          <h1 className="text-white font-parkinsans font-bold leading-none text-6xl sm:text-7xl mb-5">Delivery</h1>
          <p className="text-white text-base sm:text-lg mb-6 font-parkinsans leading-relaxed">Can&apos;t make it to us? We&apos;ll come to you — order straight from our kitchen or through your favourite app.</p>
          <div className="flex flex-wrap gap-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white font-parkinsans transition hover:brightness-110"><FaWhatsapp className="text-lg" /> WhatsApp order</a>
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-xl border border-white/70 px-6 py-3.5 text-sm text-white font-parkinsans transition hover:bg-white/15"><FaPhone className="text-sm" /> Call {PHONE_DISPLAY}</a>
          </div>
        </div>
      </div>

      {/* Order tiles */}
      <section className="mx-auto max-w-screen-xl px-6 sm:px-10 lg:px-16 py-14 sm:py-20">
        <div className="text-center mb-10">
          <h2 className="font-bold text-KC_GREEN font-wildysans leading-tight" style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}>
            Order Online
          </h2>
          <div className="mx-auto mt-5 h-px w-16 bg-KC_GREEN/15" />
        </div>

        {/* Bento grid: WhatsApp first, then each app in its own colours, with food photos in between */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[190px] lg:auto-rows-[210px] gap-3 sm:gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order direct on WhatsApp"
            className={`${TILE} col-span-2 row-span-2 lg:col-span-1 bg-[#25D366] text-white flex-col items-start justify-between p-6 sm:p-8`}
          >
            <FaWhatsapp className="h-14 w-14 sm:h-20 sm:w-20" />
            <div className="font-parkinsans">
              <p className="text-xs uppercase tracking-[0.25em] text-white/80">Order direct</p>
              <p className="mt-1 text-2xl sm:text-3xl font-bold leading-tight">From our kitchen to your door</p>
              <p className="mt-2 text-sm text-white/85">Secret discounts are sometimes awarded on direct orders.</p>
            </div>
            <OrderChip label="Chat on WhatsApp" />
          </a>

          {tile(byName("Talabat"))}
          {tile(byName("Deliveroo"))}
          {photo(FOOD[0], "col-span-2 lg:col-span-1 lg:row-span-2")}
          {tile(byName("Keeta"))}
          {tile(byName("Noon"))}
          {byName("Careem") ? tile(byName("Careem"), "lg:col-span-2") : photo(FOOD[2], "lg:col-span-2")}
          {photo(FOOD[1], "lg:col-span-2")}
        </div>
        <p className="mt-5 text-center text-xs text-KC_GREEN/50 font-parkinsans">Delivery charges may apply on direct orders.</p>
      </section>

      {/* Location — same block as the home page */}
      <div className="pb-16 sm:pb-24">
        <LocationStrip title="Find Us" />
      </div>
    </main>
  );
}
