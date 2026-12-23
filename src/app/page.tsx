import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Languages,
  MapPin,
  MessageCircle,
  Music2,
  QrCode,
  Sparkles,
  Users,
} from "lucide-react";
import { TEMPLATE_METAS } from "@/templates/registry";

const FEATURES = [
  {
    icon: Sparkles,
    title: "6 Bespoke Templates",
    body: "Switch effortlessly between Royal Maroon, Floral Pastel, Modern Minimal, Rajasthani Palace, Beach & Midnight Sangeet with zero re-entry.",
  },
  {
    icon: MessageCircle,
    title: "Built for WhatsApp",
    body: "Crisp Open Graph previews, personalized links like ?guest=Sharma-Family, and one-tap prefilled WhatsApp RSVPs.",
  },
  {
    icon: Languages,
    title: "English, Hindi & Hinglish",
    body: "Full Devanagari font pairing with one-click family blessing presets including ॐ श्री गणेशाय नमः.",
  },
  {
    icon: MapPin,
    title: "Routes, Music & Countdown",
    body: "Google Maps route links for every ceremony, optional MP3 background music, swipeable photo carousel, and live ticking countdown.",
  },
  {
    icon: QrCode,
    title: "Print-Ready QR Codes",
    body: "Download crisp PNG or SVG QR codes for printed wedding cards, welcome boards, and table tents.",
  },
  {
    icon: Users,
    title: "RSVP Dashboard & CSV",
    body: "Track guest opens, mobile vs desktop views, attendance counts, dietary notes, and export your guest list to CSV.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-[#FBF7F2] text-[#1C1614] overflow-x-clip">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#E7DDD2] bg-[#FBF7F2]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 min-h-[44px]">
            <span className="w-8 h-8 rounded-full bg-[#5E1722] text-[#E4C272] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-royal-display text-2xl font-bold text-[#2B1418]">Utsav</span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/i/vaibhav-and-khushi"
              className="hidden sm:inline-flex min-h-[40px] px-4 rounded-full text-xs font-semibold text-[#5E1722] hover:bg-[#5E1722]/8 items-center transition"
            >
              Live Demo
            </Link>
            <Link
              href="/login"
              className="min-h-[40px] px-4 rounded-full border border-[#D4C4B4] text-xs font-semibold text-[#2B1418] inline-flex items-center hover:bg-[#EFE7DE] transition"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="min-h-[40px] px-4 rounded-full bg-[#5E1722] text-[#FBF5E9] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#491019] transition"
            >
              <span>Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A0E17] via-[#3A0A12] to-[#26060B] text-[#FBF5E9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AE57]/55 bg-[#D4AE57]/12 text-[#F3D999] text-[11px] uppercase tracking-[0.22em] font-medium">
              <Music2 className="w-3.5 h-3.5" /> Mobile-First Wedding Websites
            </p>
            <h1 className="font-royal-display text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.02] tracking-tight text-[#FFF7E6]">
              Wedding invitations crafted for WhatsApp.
            </h1>
            <p className="text-base sm:text-lg text-[#EADBC0]/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Pick from 6 heirloom and modern templates, personalize your story in English, Hindi, or Hinglish, and share an animated link guests love opening on their phones.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
              <Link
                href="/dashboard/new"
                className="min-h-[52px] px-7 rounded-full bg-gradient-to-b from-[#DFBC68] to-[#B68A33] text-[#2F080E] text-sm font-bold inline-flex items-center justify-center gap-2 shadow-xl hover:brightness-105 transition"
              >
                <span>Create Your Invite</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/i/vaibhav-and-khushi?guest=Sharma-Family"
                className="min-h-[52px] px-7 rounded-full border border-[#D4AE57]/65 text-[#FFF4DC] hover:bg-white/10 text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
              >
                <span>View Vaibhav &amp; Khushi</span>
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Mobile mockup preview */}
          <div className="mx-auto w-[290px] sm:w-[320px] rounded-[42px] border-[8px] border-[#1B090C] bg-[#FBF5E9] shadow-[0_32px_90px_rgba(0,0,0,0.55)] overflow-hidden">
            <div className="h-6 bg-[#1B090C] flex items-center justify-center">
              <span className="w-16 h-3 rounded-full bg-black" />
            </div>
            <div className="relative aspect-[3/4.6] bg-[#420B14]">
              <Image
                src="/images/hero-couple.jpg"
                alt="Vaibhav & Khushi royal wedding invitation preview"
                fill
                priority
                sizes="320px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B060C] via-[#2B060C]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-center space-y-2 text-[#FFF7E6]">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#DFBC68]">Shubh Vivah</p>
                <p className="font-royal-display text-4xl font-semibold leading-none">
                  Vaibhav <span className="italic text-[#DFBC68] text-2xl">&amp;</span> Khushi
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#F1DFBA]/85">
                  12 – 14 Feb 2027 • Udaipur
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Templates Showcase */}
      <section id="templates" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#5E1722] font-semibold">
            Template Collection
          </p>
          <h2 className="font-royal-display text-4xl sm:text-5xl font-semibold text-[#1C1614]">
            Six distinct worlds, one shared schema
          </h2>
          <p className="text-sm sm:text-base text-[#6B5A52]">
            Preview the live demo in any template below — then customize your own with one click.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATE_METAS.map((tpl) => (
            <article
              key={tpl.id}
              className="group rounded-3xl bg-white border border-[#E7DDD2] overflow-hidden shadow-[0_8px_30px_rgba(43,20,24,0.06)] flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-[#2B1418]">
                <Image
                  src={tpl.previewImage}
                  alt={tpl.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/92 text-[#1C1614]">
                  {tpl.badge}
                </span>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {tpl.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="w-5 h-5 rounded-full border border-white/80"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-white/90 font-medium">{tpl.fontLabel}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-royal-display text-2xl font-semibold text-[#1C1614]">
                    {tpl.name}
                  </h3>
                  <p className="text-xs font-medium text-[#5E1722]">{tpl.tagline}</p>
                  <p className="text-xs text-[#6B5A52] leading-relaxed pt-1">{tpl.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/i/vaibhav-and-khushi?template=${tpl.id}&preview=open`}
                    className="min-h-[42px] rounded-full border border-[#5E1722]/30 text-[#5E1722] hover:bg-[#5E1722]/6 text-xs font-semibold inline-flex items-center justify-center gap-1 transition"
                  >
                    Live Demo <ExternalLink className="w-3 h-3" />
                  </Link>
                  <Link
                    href="/dashboard/new"
                    className="min-h-[42px] rounded-full bg-[#5E1722] text-[#FBF5E9] hover:bg-[#491019] text-xs font-semibold inline-flex items-center justify-center transition"
                  >
                    Use Style
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section className="bg-white border-y border-[#E7DDD2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#5E1722] font-semibold">
              Everything Couples Need
            </p>
            <h2 className="font-royal-display text-4xl font-semibold text-[#1C1614]">
              Designed for real Indian weddings
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-3xl bg-[#FBF7F2] border border-[#E7DDD2] p-6 space-y-2.5">
                  <span className="w-10 h-10 rounded-2xl bg-[#5E1722] text-[#E4C272] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-royal-display text-2xl font-semibold text-[#1C1614]">{f.title}</h3>
                  <p className="text-sm text-[#5C504B] leading-relaxed">{f.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA + Footer */}
      <footer className="bg-[#2B1418] text-[#FBF5E9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
          <h2 className="font-royal-display text-4xl sm:text-5xl font-semibold">
            Ready to share your story?
          </h2>
          <p className="text-sm sm:text-base text-[#EADBC0]/80 max-w-md mx-auto">
            Open the studio, pick a template, edit live on a 393px phone frame, and publish your personalized link.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/dashboard"
              className="min-h-[50px] px-7 rounded-full bg-gradient-to-b from-[#DFBC68] to-[#B68A33] text-[#2F080E] text-sm font-bold inline-flex items-center justify-center gap-2"
            >
              Open Studio Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#EADBC0]/55 pt-10">
            Made with Utsav
          </p>
        </div>
      </footer>
    </div>
  );
}
