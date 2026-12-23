"use client";

import Image from "next/image";
import { Building2, Calendar, Clock, ExternalLink, Gift, Hash, MapPin, ParkingCircle, Shirt, Sun, Waves } from "lucide-react";
import { useState } from "react";
import type { TemplateProps } from "../types";
import { buildMapsUrl, formatDisplayDate, getCoupleHeadline } from "@/lib/utils";
import { OceanWaveDivider } from "../motifs";
import { CountdownTimer } from "../shared/CountdownTimer";
import { GalleryCarousel } from "../shared/GalleryCarousel";
import { IntroOverlay } from "../shared/IntroOverlay";
import { MusicPlayer } from "../shared/MusicPlayer";
import { ParallaxFrame, Reveal } from "../shared/Reveal";
import { RsvpSection } from "../shared/RsvpSection";

export function BeachDestinationTemplate({
  invitation,
  guestGreeting,
  isPreview = false,
  skipIntro = false,
  onOpen,
}: TemplateProps) {
  const [opened, setOpened] = useState(skipIntro);
  const vis = invitation.settings.sectionVisibility;
  const { first, second } = getCoupleHeadline(invitation.couple);

  return (
    <div className="relative min-h-dvh w-full bg-[#F1F8FB] text-[#153243] overflow-x-clip">
      {vis.cover && !skipIntro && (
        <IntroOverlay
          opened={opened}
          onOpen={() => {
            setOpened(true);
            onOpen?.();
          }}
          style={invitation.settings.introStyle === "minimal" ? "envelope" : invitation.settings.introStyle}
          first={first}
          second={second}
          subtitle={invitation.couple.heroSubtitle}
          guestGreeting={guestGreeting}
          contained={isPreview}
          panelClassName="bg-gradient-to-b from-[#1E6F9F] via-[#3A8FB7] to-[#72B6C4] text-white"
          accentColor="#EEDFC7"
          textClassName="font-beach-display italic font-medium"
          sealClassName="bg-[#FDF9F2] text-[#15547A]"
          eyebrow="By the Sea"
          buttonLabel="Set Sail"
        />
      )}

      <main className="relative mx-auto max-w-[480px] bg-[#F8FCFD] min-h-dvh shadow-[0_0_70px_rgba(30,111,159,0.12)] overflow-x-clip">
        {/* 1. Coastal Hero */}
        {vis.cover && (
          <section className="relative bg-gradient-to-b from-[#DCEEF5] via-[#EEF7FA] to-[#F8FCFD] pt-10 px-5 text-center space-y-5">
            {guestGreeting && (
              <p className="inline-block px-4 py-1.5 rounded-full bg-white/85 border border-[#B5D8E7] text-[#1E6F9F] text-xs font-medium">
                Dear {guestGreeting}
              </p>
            )}
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#2878A4] font-semibold inline-flex items-center gap-1.5">
                <Waves className="w-3.5 h-3.5" /> Destination Wedding
              </p>
              <h1 className="font-beach-display italic text-[3.1rem] sm:text-6xl font-medium leading-[1.02] text-[#153243]">
                {first}
                <span className="block not-italic text-lg uppercase tracking-[0.26em] text-[#3B8EA5] my-1">
                  &amp;
                </span>
                {second}
              </h1>
              <p className="text-xs uppercase tracking-[0.2em] text-[#456D80] pt-1">
                {invitation.couple.heroSubtitle || formatDisplayDate(invitation.weddingDate)}
              </p>
            </div>

            <div className="mx-auto w-[92%] max-w-[360px] bg-white p-2.5 pb-6 rounded-xl shadow-[0_14px_40px_rgba(21,50,67,0.12)] -rotate-1">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src={invitation.coverImageUrl || "/images/gallery-beach.jpg"}
                  alt={`${first} and ${second}`}
                  fill
                  priority
                  sizes="(max-width: 480px) 92vw, 360px"
                  className="object-cover"
                />
              </div>
              <p className="font-beach-display italic text-sm text-[#4A6B7A] mt-3">
                Sun, salt air &amp; forever
              </p>
            </div>

            <OceanWaveDivider fillTop="transparent" fillBottom="#E6F3F8" className="w-[calc(100%+2.5rem)] -mx-5 h-14 block" />
          </section>
        )}

        {/* 2. Blessings */}
        {vis.blessings && (
          <section className="px-6 py-12 bg-[#E6F3F8] text-center">
            <Reveal variant="beach" className="space-y-4">
              {invitation.families.invocationEnabled && invitation.families.invocationText && (
                <p className="font-devanagari-serif text-xl text-[#1E6F9F]">
                  {invitation.families.invocationText}
                </p>
              )}
              <p className="text-xs uppercase tracking-[0.18em] text-[#3C6C82]">{invitation.families.blessingLine}</p>
              <div className="space-y-4 pt-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#1E6F9F] font-semibold">{invitation.families.groomParents.label}</p>
                  <p className="font-beach-display text-xl mt-0.5">{invitation.families.groomParents.mother} &amp; {invitation.families.groomParents.father}</p>
                  {invitation.families.groomParents.grandparents && <p className="text-xs text-[#4C6E80] mt-0.5">{invitation.families.groomParents.grandparents}</p>}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#1E6F9F] font-semibold">{invitation.families.brideParents.label}</p>
                  <p className="font-beach-display text-xl mt-0.5">{invitation.families.brideParents.mother} &amp; {invitation.families.brideParents.father}</p>
                  {invitation.families.brideParents.grandparents && <p className="text-xs text-[#4C6E80] mt-0.5">{invitation.families.brideParents.grandparents}</p>}
                </div>
              </div>
              {invitation.families.hostLine && <p className="font-beach-display italic text-base text-[#1E6F9F] pt-1">{invitation.families.hostLine}</p>}
              <p className="text-sm text-[#355666] leading-relaxed max-w-xs mx-auto pt-1">{invitation.families.inviteMessage}</p>
            </Reveal>
          </section>
        )}

        <OceanWaveDivider fillTop="#E6F3F8" fillBottom="#F8FCFD" className="w-full h-12 block" />

        {/* 8. Countdown */}
        {vis.countdown && (
          <section className="px-5 py-10 text-center space-y-4">
            <Reveal variant="beach">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#1E6F9F] font-semibold mb-4">
                Tides Counting Down
              </p>
              <CountdownTimer
                targetDate={invitation.weddingDate}
                boxClassName="bg-[#EAF5F9] border border-[#C3E0EC] rounded-2xl px-2 py-3.5"
                numberClassName="font-beach-display text-3xl font-medium text-[#154A69] tabular-nums leading-none"
                labelClassName="text-[10px] uppercase tracking-[0.16em] text-[#4A778C] mt-1.5"
                dividerClassName="text-[#66B2B2] text-lg"
              />
            </Reveal>
          </section>
        )}

        {/* 3. Events */}
        {vis.events && invitation.events.length > 0 && (
          <section className="px-5 py-12 space-y-5">
            <Reveal variant="beach" className="text-center">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#2878A4] font-semibold">Weekend Plan</p>
              <h2 className="font-beach-display italic text-4xl text-[#153243]">By the Coast</h2>
            </Reveal>
            <div className="space-y-4">
              {[...invitation.events]
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((ev, idx) => (
                  <Reveal key={ev.id} variant="beach" delay={idx * 0.05}>
                    <article className="rounded-3xl bg-white border border-[#D4E7F0] p-5 shadow-[0_8px_24px_rgba(30,111,159,0.06)] space-y-2.5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#1E6F9F] font-semibold">
                        {ev.dayLabel} · {formatDisplayDate(ev.date)}
                      </p>
                      <h3 className="font-beach-display text-2xl text-[#153243]">{ev.name}</h3>
                      {ev.description && <p className="text-xs text-[#4C6673] leading-relaxed">{ev.description}</p>}
                      <div className="space-y-1 text-sm text-[#355666]">
                        <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#66B2B2] shrink-0" /> {ev.timeLabel}</p>
                        <p className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#66B2B2] shrink-0 mt-0.5" /> <span>{ev.venue}{ev.address ? <span className="block text-xs text-[#4C6E80]">{ev.address}</span> : null}</span></p>
                        {ev.dressCode && <p className="flex items-center gap-2"><Shirt className="w-4 h-4 text-[#1E6F9F] shrink-0" /> {ev.dressCode}</p>}
                        <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#1E6F9F] shrink-0" /> {formatDisplayDate(ev.date)}</p>
                      </div>
                      <a
                        href={buildMapsUrl(ev)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 min-h-[44px] w-full rounded-full bg-[#1E6F9F] hover:bg-[#175C85] text-white text-xs font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition"
                      >
                        <MapPin className="w-3.5 h-3.5" /> See the Route <ExternalLink className="w-3 h-3" />
                      </a>
                    </article>
                  </Reveal>
                ))}
            </div>
          </section>
        )}

        {/* 4. Couple */}
        {vis.couple && (
          <section className="px-5 py-12 bg-[#F4ECE0]/70 space-y-6">
            <Reveal variant="beach" className="text-center">
              <h2 className="font-beach-display italic text-4xl text-[#153243]">Meet Us</h2>
              {invitation.couple.loveNote && (
                <p className="text-sm text-[#4F5D66] mt-2 max-w-xs mx-auto leading-relaxed">
                  &ldquo;{invitation.couple.loveNote}&rdquo;
                </p>
              )}
            </Reveal>
            <div className="space-y-5">
              {[
                { label: "Groom", p: invitation.couple.groom, tilt: "-rotate-1" },
                { label: "Bride", p: invitation.couple.bride, tilt: "rotate-1" },
              ].map(({ label, p, tilt }) => (
                <Reveal key={label} variant="beach">
                  <div className={`bg-white p-3 rounded-2xl shadow-md border border-[#E6D5BE] ${tilt}`}>
                    <ParallaxFrame distance={10} className="aspect-[3/4] rounded-xl bg-[#DCEEF5]">
                      <Image src={p.photoUrl} alt={p.fullName} fill loading="lazy" sizes="440px" className="object-cover object-top scale-105" />
                    </ParallaxFrame>
                    <div className="pt-3 pb-1 text-center space-y-1">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#1E6F9F] font-semibold">{label}</p>
                      <h3 className="font-beach-display text-2xl">{p.fullName}</h3>
                      <p className="text-xs text-[#4C6673] leading-relaxed">{p.bio}</p>
                      {p.instagram && <p className="text-xs text-[#1E6F9F]">{p.instagram}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 5. Gallery */}
        {vis.gallery && invitation.gallery.length > 0 && (
          <section className="px-5 py-12 space-y-5">
            <h2 className="font-beach-display italic text-4xl text-center">Postcards</h2>
            <GalleryCarousel
              images={invitation.gallery}
              frameClassName="rounded-2xl overflow-hidden border-4 border-white shadow-lg"
              buttonClassName="bg-[#1E6F9F]/90 text-white hover:bg-[#1E6F9F]"
              activeDotClassName="bg-[#1E6F9F] w-6"
              dotClassName="bg-[#1E6F9F]/25 w-2"
              captionClassName="font-beach-display italic text-sm text-[#4A6B7A] text-center mt-3"
            />
          </section>
        )}

        {/* 6. RSVP */}
        {vis.rsvp && (
          <section className="px-5 py-12 bg-[#1E6F9F]">
            <Reveal variant="beach">
              <RsvpSection
                invitation={invitation}
                guestGreeting={guestGreeting}
                isPreview={isPreview}
                cardClassName="rounded-3xl bg-[#F8FCFD] border border-white/60 p-5 shadow-xl"
                headingClassName="font-beach-display italic text-3xl text-[#153243]"
                primaryButtonClassName="bg-[#1B6B40] text-white"
                secondaryButtonClassName="bg-[#1E6F9F] text-white"
                inputClassName="w-full min-h-[44px] rounded-xl border border-[#BEDAE6] bg-white px-3.5 text-base focus:outline-none focus:ring-2 focus:ring-[#1E6F9F]"
              />
            </Reveal>
          </section>
        )}

        {/* 7. Things to know */}
        {vis.thingsToKnow && (
          <section className="px-5 py-12 space-y-3">
            <h2 className="font-beach-display italic text-3xl text-center mb-3">Coastal Guide</h2>
            {[
              invitation.extras.hashtag && { icon: Hash, t: "Hashtag", v: invitation.extras.hashtag },
              invitation.extras.weatherNote && { icon: Sun, t: "Forecast", v: invitation.extras.weatherNote },
              invitation.extras.dressCodeSummary && { icon: Shirt, t: "What to Pack", v: invitation.extras.dressCodeSummary },
              invitation.extras.parkingNote && { icon: ParkingCircle, t: "Parking & Transfers", v: invitation.extras.parkingNote },
              invitation.extras.giftNote && { icon: Gift, t: "A Note on Gifts", v: invitation.extras.giftNote },
            ]
              .filter(Boolean)
              .map((row) => {
                const r = row as { icon: typeof Hash; t: string; v: string };
                const Icon = r.icon;
                return (
                  <div key={r.t} className="rounded-2xl bg-[#EEF7FA] border border-[#CBE2EC] p-4 flex gap-3 items-start">
                    <Icon className="w-4 h-4 text-[#1E6F9F] shrink-0 mt-1" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#1E6F9F] font-semibold">{r.t}</p>
                      <p className="text-sm text-[#355666] mt-0.5 leading-relaxed">{r.v}</p>
                    </div>
                  </div>
                );
              })}

            {invitation.extras.stayRecommendations.length > 0 && (
              <div className="rounded-2xl bg-[#EEF7FA] border border-[#CBE2EC] p-4 space-y-2.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#1E6F9F] font-semibold flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#1E6F9F]" /> Stay Recommendations
                </p>
                {invitation.extras.stayRecommendations.map((s) => (
                  <div key={s.name} className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#153243]">{s.name}</p>
                    <p className="text-xs text-[#4C6673]">{s.note}</p>
                    {s.mapLink && (
                      <a href={s.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-[#1E6F9F] underline underline-offset-2 pt-0.5">
                        View map <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}

            {invitation.extras.customCards.map((card) => (
              <div key={card.id} className="rounded-2xl bg-[#EEF7FA] border border-[#CBE2EC] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#1E6F9F] font-semibold">{card.title}</p>
                <p className="text-sm text-[#355666] mt-0.5 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </section>
        )}

        {vis.footer && (
          <footer className="px-6 py-12 pb-20 text-center bg-[#153243] text-[#E6F3F8] space-y-2">
            <Waves className="w-6 h-6 mx-auto text-[#7FC4CF]" />
            <p className="font-beach-display italic text-3xl">{first} &amp; {second}</p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#A8D1DF] pt-2">Made with Utsav</p>
          </footer>
        )}
      </main>

      {vis.music && invitation.musicUrl && (
        <MusicPlayer
          src={invitation.musicUrl}
          title={invitation.musicTitle}
          autoPlaySignal={opened && !isPreview}
          disabled={isPreview}
          className="bg-[#153243] text-white border-[#7FC4CF]/60"
        />
      )}
    </div>
  );
}
