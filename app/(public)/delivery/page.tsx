import type { Metadata } from "next";
import { FaWhatsapp, FaPhone, FaArrowRight } from "react-icons/fa";
import LocationStrip from "@components/Home/LocationStrip";
import { DELIVERY_PLATFORMS, WHATSAPP_URL, PHONE_DISPLAY, PHONE_HREF } from "@lib/links";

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

        {/* WhatsApp — direct from the kitchen */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-[#25D366] px-7 py-7 sm:px-10 sm:py-9 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          <div className="flex items-center gap-5">
            <FaWhatsapp className="h-12 w-12 sm:h-14 sm:w-14 shrink-0" />
            <div className="font-parkinsans">
              <p className="text-2xl sm:text-3xl font-bold leading-tight">Order direct from our kitchen</p>
              <p className="mt-1 text-sm sm:text-base text-white/85">Message us on WhatsApp. Secret discounts are sometimes awarded on direct orders.</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-white/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide font-parkinsans transition group-hover:bg-white/30">
            Chat now <FaArrowRight className="text-xs" />
          </span>
        </a>

        {/* Delivery apps */}
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:flex">
          {DELIVERY_PLATFORMS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order on ${p.name}`}
              className="group flex aspect-[4/3] lg:flex-1 flex-col justify-between rounded-3xl p-5 sm:p-6 shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
              style={{ backgroundColor: p.bg, color: p.fg }}
            >
              <span className="text-xs uppercase tracking-[0.2em] opacity-80 font-parkinsans">Order on</span>
              <span className="flex items-end justify-between gap-2">
                <span className="text-2xl sm:text-3xl font-bold font-parkinsans leading-none">{p.name}</span>
                <FaArrowRight className="mb-1 text-sm opacity-70 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </span>
            </a>
          ))}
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
