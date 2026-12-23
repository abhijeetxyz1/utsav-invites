"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useState } from "react";
import type { TemplateProps } from "../types";
import { buildMapsUrl, formatDisplayDate, getCoupleHeadline } from "@/lib/utils";
import { CountdownTimer } from "../shared/CountdownTimer";
import { GalleryCarousel } from "../shared/GalleryCarousel";
import { IntroOverlay } from "../shared/IntroOverlay";
import { MusicPlayer } from "../shared/MusicPlayer";
import { ParallaxFrame, Reveal } from "../shared/Reveal";
import { RsvpSection } from "../shared/RsvpSection";

export function ModernMinimalTemplate({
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
    <div className="relative min-h-dvh w-full bg-[#FAFAFA] text-[#111111] overflow-x-clip">
      {vis.cover && !skipIntro && (
        <IntroOverlay
          opened={opened}
          onOpen={() => {
            setOpened(true);
            onOpen?.();
          }}
          style="minimal"
          first={first}
          second={second}
          subtitle={invitation.couple.heroSubtitle}
          guestGreeting={guestGreeting}
          contained={isPreview}
          panelClassName="bg-[#111111] text-[#FAFAFA]"
          accentColor="#C4BCB0"
          textClassName="font-minimal-display font-bold tracking-tight uppercase"
          sealClassName="bg-[#FAFAFA] text-[#111111]"
          eyebrow="Edition 2027"
          buttonLabel="Enter Invitation"
        />
      )}

      <main className="relative mx-auto max-w-[480px] bg-[#FAFAFA] min-h-dvh border-x border-[#E5E5E5] overflow-x-clip">
        {/* 1. Editorial Masthead Cover */}
        {vis.cover && (
          <section className="px-5 pt-6 pb-10 border-b border-[#111111]">
            <div className="flex items-center justify-between border-b border-[#111111]/15 pb-3 mb-6 text-[10px] uppercase tracking-[0.26em] font-medium">
              <span>Issue No. 01</span>
              <span>{guestGreeting ? `For ${guestGreeting}` : "Wedding Edition"}</span>
            </div>

            <div className="space-y-1">
              <h1 className="font-minimal-display text-[3.1rem] sm:text-6xl font-bold uppercase tracking-[-0.04em] leading-[0.88]">
                {first}
                <span className="font-minimal-editorial italic font-normal text-3xl tracking-normal lowercase px-2 text-[#6B655D]">
                  &amp;
                </span>
                <span className="block">{second}</span>
              </h1>
              <p className="pt-3 text-xs uppercase tracking-[0.2em] text-[#555]">
                {invitation.couple.heroSubtitle || formatDisplayDate(invitation.weddingDate)}
              </p>
            </div>

            <div className="mt-6 relative aspect-[4/5] w-full bg-[#E7E5E4] overflow-hidden">
              <Image
                src={invitation.coverImageUrl || "/images/gallery-minimal.jpg"}
                alt={`${first} and ${second}`}
                fill
                priority
                sizes="(max-width: 480px) 92vw, 440px"
                className="object-cover grayscale-[22%] contrast-[1.06]"
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#555]">
              <span>Save the Date</span>
              <span className="font-semibold text-[#111111] tabular-nums">
                {formatDisplayDate(invitation.weddingDate)}
              </span>
            </div>
          </section>
        )}

        {/* 2. Blessings */}
        {vis.blessings && (
          <section className="px-5 py-14 border-b border-[#111111]/15">
            <Reveal variant="minimal" className="space-y-6">
              {invitation.families.invocationEnabled && invitation.families.invocationText && (
                <p className="font-devanagari-serif text-lg tracking-wide text-[#222]">
                  {invitation.families.invocationText}
                </p>
              )}
              <p className="font-minimal-editorial italic text-xl leading-snug text-[#111]">
                {invitation.families.blessingLine}
              </p>
              <div className="grid grid-cols-1 gap-5 pt-2 border-t border-[#111111]/15">
                <div className="pt-3">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#666]">
                    {invitation.families.groomParents.label}
                  </p>
                  <p className="text-base font-semibold mt-1">
                    {invitation.families.groomParents.mother} &amp; {invitation.families.groomParents.father}
                  </p>
                  {invitation.families.groomParents.grandparents && (
                    <p className="text-xs text-[#666] mt-0.5">{invitation.families.groomParents.grandparents}</p>
                  )}
                </div>
                <div className="border-t border-[#111111]/10 pt-3">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#666]">
                    {invitation.families.brideParents.label}
                  </p>
                  <p className="text-base font-semibold mt-1">
                    {invitation.families.brideParents.mother} &amp; {invitation.families.brideParents.father}
                  </p>
                  {invitation.families.brideParents.grandparents && (
                    <p className="text-xs text-[#666] mt-0.5">{invitation.families.brideParents.grandparents}</p>
                  )}
                </div>
              </div>
              {invitation.families.hostLine && (
                <p className="font-minimal-editorial italic text-base text-[#222]">{invitation.families.hostLine}</p>
              )}
              <p className="text-sm text-[#444] leading-relaxed">{invitation.families.inviteMessage}</p>
            </Reveal>
          </section>
        )}

        {/* 8. Countdown */}
        {vis.countdown && (
          <section className="px-5 py-12 bg-[#111111] text-[#FAFAFA]">
            <Reveal variant="minimal" className="space-y-4">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#A89F91]">
                <span>Countdown</span>
                <span>To Forever</span>
              </div>
              <CountdownTimer
                targetDate={invitation.weddingDate}
                boxClassName="bg-transparent border border-white/25 rounded-none px-1.5 py-3"
                numberClassName="font-minimal-display text-3xl font-bold tabular-nums leading-none"
                labelClassName="text-[9px] uppercase tracking-[0.2em] text-[#B8B2A8] mt-1.5"
                dividerClassName="text-white/35 text-xl"
              />
            </Reveal>
          </section>
        )}

        {/* 3. Numbered Ledger Events */}
        {vis.events && invitation.events.length > 0 && (
          <section className="px-5 py-14 border-b border-[#111111]">
            <Reveal variant="minimal" className="mb-8 flex items-end justify-between border-b border-[#111111] pb-3">
              <h2 className="font-minimal-display text-3xl font-bold uppercase tracking-tight">Itinerary</h2>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#666]">
                {invitation.events.length} Events
              </span>
            </Reveal>

            <div className="divide-y divide-[#111111]/20">
              {[...invitation.events]
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((ev, idx) => (
                  <Reveal key={ev.id} variant="minimal" delay={idx * 0.04}>
                    <article className="py-6 space-y-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-minimal-display text-xs font-bold tracking-[0.18em] text-[#666] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#555]">
                          {ev.dayLabel} · {formatDisplayDate(ev.date)}
                        </span>
                      </div>
                      <h3 className="font-minimal-editorial text-3xl leading-tight">{ev.name}</h3>
                      {ev.description && <p className="text-sm text-[#444] leading-relaxed">{ev.description}</p>}
                      <div className="grid grid-cols-1 gap-1 text-sm text-[#333]">
                        <p>{ev.timeLabel}</p>
                        <p className="font-medium">{ev.venue}</p>
                        {ev.address && <p className="text-xs text-[#666]">{ev.address}</p>}
                        {ev.dressCode && <p className="text-xs uppercase tracking-[0.16em] text-[#666]">Attire: {ev.dressCode}</p>}
                      </div>
                      <a
                        href={buildMapsUrl(ev)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 min-h-[44px] w-full border border-[#111111] px-4 text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-between hover:bg-[#111111] hover:text-white transition"
                      >
                        <span className="inline-flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> See the Route</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </article>
                  </Reveal>
                ))}
            </div>
          </section>
        )}

        {/* 4. Couple */}
        {vis.couple && (
          <section className="px-5 py-14 border-b border-[#111111]/15 space-y-8">
            <Reveal variant="minimal" className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#666]">Profiles</p>
              <h2 className="font-minimal-display text-3xl font-bold uppercase tracking-tight">The Couple</h2>
              {invitation.couple.loveNote && (
                <p className="font-minimal-editorial italic text-lg leading-relaxed text-[#2F2F2F]">
                  {invitation.couple.loveNote}
                </p>
              )}
            </Reveal>

            <div className="space-y-8">
              {[
                { label: "Groom", p: invitation.couple.groom },
                { label: "Bride", p: invitation.couple.bride },
              ].map(({ label, p }) => (
                <Reveal key={label} variant="minimal">
                  <div className="space-y-3">
                    <ParallaxFrame distance={10} className="aspect-[3/4] bg-[#E5E5E5]">
                      <Image src={p.photoUrl} alt={p.fullName} fill loading="lazy" sizes="440px" className="object-cover object-top grayscale-[28%] scale-105" />
                    </ParallaxFrame>
                    <div className="flex items-baseline justify-between border-b border-[#111111]/20 pb-2">
                      <h3 className="font-minimal-editorial text-2xl">{p.fullName}</h3>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#666]">{label}</span>
                    </div>
                    <p className="text-sm text-[#444] leading-relaxed">{p.bio}</p>
                    {p.instagram && <p className="text-xs text-[#666]">{p.instagram}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 5. Gallery */}
        {vis.gallery && invitation.gallery.length > 0 && (
          <section className="px-5 py-14 border-b border-[#111111]/15 space-y-5">
            <div className="flex items-baseline justify-between">
              <h2 className="font-minimal-display text-2xl font-bold uppercase tracking-tight">Archive</h2>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#666]">Swipe →</span>
            </div>
            <GalleryCarousel
              images={invitation.gallery}
              frameClassName="rounded-none overflow-hidden border border-[#111111]"
              buttonClassName="bg-[#111111]/90 text-white hover:bg-[#111111]"
              activeDotClassName="bg-[#111111] w-6 rounded-none"
              dotClassName="bg-[#111111]/25 w-2 rounded-none"
              captionClassName="text-xs uppercase tracking-[0.14em] text-[#555] text-center mt-3"
            />
          </section>
        )}

        {/* 6. RSVP */}
        {vis.rsvp && (
          <section className="px-5 py-14 bg-[#F1EFEA] border-b border-[#111111]/15">
            <Reveal variant="minimal">
              <RsvpSection
                invitation={invitation}
                guestGreeting={guestGreeting}
                isPreview={isPreview}
                cardClassName="rounded-none bg-white border border-[#111111] p-5"
                headingClassName="font-minimal-display text-2xl font-bold uppercase tracking-tight"
                primaryButtonClassName="bg-[#111111] text-white hover:bg-neutral-800 rounded-none uppercase tracking-[0.14em] text-xs"
                secondaryButtonClassName="bg-transparent border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white rounded-none uppercase tracking-[0.14em] text-xs"
                inputClassName="w-full min-h-[44px] rounded-none border border-[#111111]/35 bg-white px-3 text-base focus:outline-none focus:ring-2 focus:ring-[#111111]"
              />
            </Reveal>
          </section>
        )}

        {/* 7. Things to know */}
        {vis.thingsToKnow && (
          <section className="px-5 py-14 space-y-4">
            <h2 className="font-minimal-display text-2xl font-bold uppercase tracking-tight border-b border-[#111111] pb-2">
              Details
            </h2>
            <dl className="divide-y divide-[#111111]/15 text-sm">
              {invitation.extras.hashtag && (
                <div className="py-3 flex justify-between gap-4"><dt className="text-[11px] uppercase tracking-[0.18em] text-[#666]">Hashtag</dt><dd className="font-semibold text-right">{invitation.extras.hashtag}</dd></div>
              )}
              {invitation.extras.weatherNote && (
                <div className="py-3 space-y-1"><dt className="text-[11px] uppercase tracking-[0.18em] text-[#666]">Weather</dt><dd className="text-[#333] leading-relaxed">{invitation.extras.weatherNote}</dd></div>
              )}
              {invitation.extras.dressCodeSummary && (
                <div className="py-3 space-y-1"><dt className="text-[11px] uppercase tracking-[0.18em] text-[#666]">Dress Code</dt><dd className="text-[#333] leading-relaxed">{invitation.extras.dressCodeSummary}</dd></div>
              )}
              {invitation.extras.parkingNote && (
                <div className="py-3 space-y-1"><dt className="text-[11px] uppercase tracking-[0.18em] text-[#666]">Parking</dt><dd className="text-[#333] leading-relaxed">{invitation.extras.parkingNote}</dd></div>
              )}
              {invitation.extras.stayRecommendations.length > 0 && (
                <div className="py-3 space-y-2">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#666]">Stay</dt>
                  {invitation.extras.stayRecommendations.map((s) => (
                    <dd key={s.name} className="space-y-0.5">
                      <strong className="block">{s.name}</strong>
                      <span className="text-xs text-[#555] block">{s.note}</span>
                      {s.mapLink && (
                        <a
                          href={s.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] underline underline-offset-2 text-[#111] pt-0.5"
                        >
                          Map <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </dd>
                  ))}
                </div>
              )}
              {invitation.extras.giftNote && (
                <div className="py-3 space-y-1"><dt className="text-[11px] uppercase tracking-[0.18em] text-[#666]">Gifts</dt><dd className="text-[#333] leading-relaxed">{invitation.extras.giftNote}</dd></div>
              )}
              {invitation.extras.customCards.map((card) => (
                <div key={card.id} className="py-3 space-y-1">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#666]">{card.title}</dt>
                  <dd className="text-[#333] leading-relaxed">{card.body}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {vis.footer && (
          <footer className="px-5 py-12 pb-20 bg-[#111111] text-[#FAFAFA] text-center space-y-2">
            <p className="font-minimal-display text-xl uppercase tracking-[0.14em]">{first} &amp; {second}</p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#A89F91] pt-2">Made with Utsav</p>
          </footer>
        )}
      </main>

      {vis.music && invitation.musicUrl && (
        <MusicPlayer
          src={invitation.musicUrl}
          title={invitation.musicTitle}
          autoPlaySignal={opened && !isPreview}
          disabled={isPreview}
          className="bg-[#111111] text-white border-white/30"
        />
      )}
    </div>
  );
}
