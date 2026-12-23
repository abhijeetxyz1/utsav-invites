"use client";

import Image from "next/image";
import { Calendar, Clock, ExternalLink, Hash, Heart, MapPin, ParkingCircle, Shirt, Sparkles, Sun, Building2, Gift } from "lucide-react";
import { useState } from "react";
import type { TemplateProps } from "../types";
import { buildMapsUrl, formatDisplayDate, getCoupleHeadline } from "@/lib/utils";
import { MandalaMotif, OrnateDivider, PaisleyCorner } from "../motifs";
import { CountdownTimer } from "../shared/CountdownTimer";
import { GalleryCarousel } from "../shared/GalleryCarousel";
import { IntroOverlay } from "../shared/IntroOverlay";
import { MusicPlayer } from "../shared/MusicPlayer";
import { ParallaxFrame, Reveal } from "../shared/Reveal";
import { RsvpSection } from "../shared/RsvpSection";

export function RoyalMaroonTemplate({
  invitation,
  guestGreeting,
  isPreview = false,
  skipIntro = false,
  onOpen,
}: TemplateProps) {
  const [opened, setOpened] = useState(skipIntro);
  const vis = invitation.settings.sectionVisibility;
  const { first, second, connector } = getCoupleHeadline(invitation.couple);

  const handleOpen = () => {
    setOpened(true);
    onOpen?.();
  };

  return (
    <div className="relative min-h-dvh w-full bg-[#FBF5E9] text-[#2B1418] overflow-x-clip paper-grain">
      {vis.cover && !skipIntro && (
        <IntroOverlay
          opened={opened}
          onOpen={handleOpen}
          style={invitation.settings.introStyle === "minimal" ? "curtain" : invitation.settings.introStyle}
          first={first}
          second={second}
          subtitle={invitation.couple.heroSubtitle}
          guestGreeting={guestGreeting}
          contained={isPreview}
          panelClassName="bg-[#4A0E17] text-[#FBF5E9]"
          accentColor="#D4AE57"
          textClassName="font-royal-display font-semibold tracking-wide"
          sealClassName="bg-gradient-to-b from-[#DFBC68] to-[#B68A33] text-[#35080F]"
          eyebrow="Shubh Vivah"
          buttonLabel="Tap to Open"
        />
      )}

      {/* Centered mobile-first sacred canvas */}
      <main className="relative mx-auto max-w-[480px] bg-[#FBF5E9] shadow-[0_0_80px_rgba(58,12,20,0.16)] min-h-dvh overflow-x-clip">
        {/* 1. HERO / COVER */}
        {vis.cover && (
          <section className="relative min-h-[min(100dvh,780px)] bg-[#420B14] text-[#FBF5E9] flex flex-col items-center justify-between px-5 py-8 overflow-hidden">
            {/* Ambient mandala watermark */}
            <div className="pointer-events-none absolute -top-20 -right-20 opacity-20">
              <MandalaMotif className="w-72 h-72" stroke="#D8B360" />
            </div>
            <div className="pointer-events-none absolute -bottom-24 -left-24 opacity-15">
              <MandalaMotif className="w-64 h-64" stroke="#D8B360" />
            </div>

            {/* Gold corner filigree */}
            <PaisleyCorner className="absolute top-3 left-3 w-14 h-14 opacity-80" color="#D4AE57" />
            <PaisleyCorner className="absolute top-3 right-3 w-14 h-14 opacity-80 -scale-x-100" color="#D4AE57" />
            <PaisleyCorner className="absolute bottom-3 left-3 w-14 h-14 opacity-80 -scale-y-100" color="#D4AE57" />
            <PaisleyCorner className="absolute bottom-3 right-3 w-14 h-14 opacity-80 -scale-x-100 -scale-y-100" color="#D4AE57" />

            <div className="relative z-10 text-center pt-4 space-y-2">
              {guestGreeting && (
                <p className="inline-block px-4 py-1.5 rounded-full border border-[#D4AE57]/60 bg-[#D4AE57]/10 text-[#F4DDA0] text-xs tracking-[0.14em] uppercase">
                  Dear {guestGreeting}
                </p>
              )}
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#DFBC68]">
                Royal Wedding Invitation
              </p>
            </div>

            {/* Arched Hero Couple Photo */}
            <div className="relative z-10 my-5 w-[82%] max-w-[300px]">
              <div className="p-2 rounded-t-[999px] rounded-b-2xl border border-[#D4AE57]/65 bg-[#31060D]/50">
                <div className="relative aspect-[3/4] w-full rounded-t-[999px] rounded-b-xl overflow-hidden bg-[#29050A]">
                  <Image
                    src={invitation.coverImageUrl || "/images/hero-couple.jpg"}
                    alt={`${first} and ${second}`}
                    fill
                    priority
                    sizes="(max-width: 480px) 82vw, 300px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C050C]/65 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            <div className="relative z-10 text-center pb-3 space-y-2">
              <h1 className="font-royal-display text-[2.65rem] sm:text-5xl font-semibold leading-[1.02] tracking-wide text-[#FFF7E6]">
                {first}
                <span className="block font-royal-display italic text-xl font-normal text-[#DFBC68] my-1">
                  {connector}
                </span>
                {second}
              </h1>
              <OrnateDivider color="#D4AE57" className="w-44 h-5 mx-auto" />
              <p className="text-xs uppercase tracking-[0.2em] text-[#F1DFBA]/90">
                {invitation.couple.heroSubtitle || formatDisplayDate(invitation.weddingDate)}
              </p>
            </div>
          </section>
        )}

        {/* 2. BLESSINGS */}
        {vis.blessings && (
          <section className="relative px-6 py-14 text-center border-b border-[#D4AE57]/30">
            <Reveal variant="royal" className="space-y-5">
              {invitation.families.invocationEnabled && invitation.families.invocationText && (
                <div className="space-y-2">
                  <MandalaMotif className="w-16 h-16 mx-auto opacity-85" stroke="#8C1D2C" />
                  <p className="font-devanagari-serif text-xl sm:text-2xl font-semibold text-[#6E1220] tracking-wide">
                    {invitation.families.invocationText}
                  </p>
                </div>
              )}

              <p className="text-xs uppercase tracking-[0.2em] text-[#7D5831] font-medium">
                {invitation.families.blessingLine}
              </p>

              <OrnateDivider color="#B98E38" className="w-44 h-5 mx-auto" />

              <div className="grid grid-cols-1 gap-5 pt-2">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C1D2C]/80 font-medium">
                    {invitation.families.groomParents.label}
                  </p>
                  <p className="font-royal-display text-2xl font-semibold text-[#3C0B13]">
                    {invitation.families.groomParents.mother} &amp; {invitation.families.groomParents.father}
                  </p>
                  {invitation.families.groomParents.grandparents && (
                    <p className="text-xs text-[#6B4E42] leading-relaxed">
                      {invitation.families.groomParents.grandparents}
                    </p>
                  )}
                </div>

                <Heart className="w-4 h-4 mx-auto text-[#B98E38]" aria-hidden="true" />

                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C1D2C]/80 font-medium">
                    {invitation.families.brideParents.label}
                  </p>
                  <p className="font-royal-display text-2xl font-semibold text-[#3C0B13]">
                    {invitation.families.brideParents.mother} &amp; {invitation.families.brideParents.father}
                  </p>
                  {invitation.families.brideParents.grandparents && (
                    <p className="text-xs text-[#6B4E42] leading-relaxed">
                      {invitation.families.brideParents.grandparents}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-4 max-w-xs mx-auto space-y-2">
                <p className="font-royal-display italic text-lg text-[#5A1E27]">
                  {invitation.families.hostLine}
                </p>
                <p className="text-sm text-[#4F3931] leading-relaxed">
                  {invitation.families.inviteMessage}
                </p>
              </div>
            </Reveal>
          </section>
        )}

        {/* 8. COUNTDOWN BAND */}
        {vis.countdown && (
          <section className="px-5 py-12 bg-[#4A0E17] text-[#FBF5E9] text-center relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 opacity-10 flex items-center justify-center">
              <MandalaMotif className="w-80 h-80" stroke="#DFBC68" />
            </div>
            <Reveal variant="royal" className="relative z-10 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#DFBC68]">
                Counting Down to the Sacred Hour
              </p>
              <CountdownTimer
                targetDate={invitation.weddingDate}
                boxClassName="bg-[#34070E]/75 border border-[#D4AE57]/45 rounded-xl px-2 py-3.5"
                numberClassName="font-royal-display text-3xl font-semibold text-[#FFF4DC] tabular-nums leading-none"
                labelClassName="text-[10px] uppercase tracking-[0.18em] text-[#DFBC68] mt-1.5"
                dividerClassName="text-[#D4AE57]/70 text-xl"
              />
            </Reveal>
          </section>
        )}

        {/* 3. EVENTS */}
        {vis.events && invitation.events.length > 0 && (
          <section className="px-5 py-14 space-y-8 border-b border-[#D4AE57]/30">
            <Reveal variant="royal" className="text-center space-y-2">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8C1D2C]">
                Wedding Itinerary
              </p>
              <h2 className="font-royal-display text-4xl font-semibold text-[#3C0B13]">
                The Celebrations
              </h2>
              <OrnateDivider color="#B98E38" className="w-40 h-5 mx-auto" />
            </Reveal>

            <div className="space-y-5">
              {[...invitation.events]
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((ev, idx) => (
                  <Reveal key={ev.id} variant="royal" delay={idx * 0.05}>
                    <article className="relative rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/45 p-5 shadow-[0_8px_28px_rgba(74,14,23,0.06)]">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C1D2C] font-medium">
                            {ev.dayLabel || formatDisplayDate(ev.date)}
                          </p>
                          <h3 className="font-royal-display text-[1.75rem] leading-tight font-semibold text-[#3C0B13]">
                            {ev.name}
                          </h3>
                        </div>
                        <span className="shrink-0 w-9 h-9 rounded-full bg-[#4A0E17] text-[#E4C272] flex items-center justify-center font-royal-display text-sm font-semibold">
                          0{idx + 1}
                        </span>
                      </div>

                      {ev.description && (
                        <p className="text-sm text-[#574038] leading-relaxed mb-4">
                          {ev.description}
                        </p>
                      )}

                      <dl className="space-y-2 text-sm text-[#3F2A24] border-t border-[#C9A24B]/25 pt-3.5">
                        <div className="flex items-start gap-2.5">
                          <Calendar className="w-4 h-4 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{formatDisplayDate(ev.date)}</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <Clock className="w-4 h-4 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{ev.timeLabel}</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <p className="font-medium">{ev.venue}</p>
                            {ev.address && <p className="text-xs text-[#6B4E42]">{ev.address}</p>}
                          </div>
                        </div>
                        {ev.dressCode && (
                          <div className="flex items-start gap-2.5">
                            <Shirt className="w-4 h-4 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>Dress code: {ev.dressCode}</span>
                          </div>
                        )}
                      </dl>

                      <a
                        href={buildMapsUrl(ev)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 min-h-[44px] w-full rounded-full border border-[#4A0E17] text-[#4A0E17] hover:bg-[#4A0E17] hover:text-[#FBF5E9] text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition active:scale-[0.98]"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>See the Route</span>
                        <ExternalLink className="w-3 h-3 opacity-70" />
                      </a>
                    </article>
                  </Reveal>
                ))}
            </div>
          </section>
        )}

        {/* 4. MEET THE BRIDE & GROOM */}
        {vis.couple && (
          <section className="px-5 py-14 space-y-8 border-b border-[#D4AE57]/30 bg-[#F6ECDA]/70">
            <Reveal variant="royal" className="text-center space-y-2">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8C1D2C]">
                Two Hearts, One Journey
              </p>
              <h2 className="font-royal-display text-4xl font-semibold text-[#3C0B13]">
                Meet the Couple
              </h2>
              <OrnateDivider color="#B98E38" className="w-40 h-5 mx-auto" />
            </Reveal>

            {invitation.couple.loveNote && (
              <Reveal variant="royal">
                <p className="font-royal-display italic text-lg text-center text-[#522429] leading-relaxed px-2">
                  &ldquo;{invitation.couple.loveNote}&rdquo;
                </p>
              </Reveal>
            )}

            <div className="space-y-6">
              {[
                { label: "The Groom", person: invitation.couple.groom },
                { label: "The Bride", person: invitation.couple.bride },
              ].map((item, idx) => (
                <Reveal key={item.label} variant="royal" delay={idx * 0.08}>
                  <div className="rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#C9A24B]/45 shadow-sm">
                    <ParallaxFrame distance={12} className="aspect-[3/4] w-full bg-[#3C0B13]/10">
                      <Image
                        src={item.person.photoUrl || (idx === 0 ? "/images/groom-portrait.jpg" : "/images/bride-portrait.jpg")}
                        alt={item.person.fullName}
                        fill
                        loading="lazy"
                        sizes="(max-width: 480px) 92vw, 440px"
                        className="object-cover object-top scale-105"
                      />
                    </ParallaxFrame>
                    <div className="p-5 text-center space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C1D2C] font-medium">
                        {item.label}
                      </p>
                      <h3 className="font-royal-display text-3xl font-semibold text-[#3C0B13]">
                        {item.person.fullName}
                      </h3>
                      <p className="text-sm text-[#574038] leading-relaxed">{item.person.bio}</p>
                      {item.person.instagram && (
                        <p className="text-xs text-[#8C1D2C]/80 pt-1">{item.person.instagram}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 5. PHOTO GALLERY */}
        {vis.gallery && invitation.gallery.length > 0 && (
          <section className="px-5 py-14 space-y-7 border-b border-[#D4AE57]/30">
            <Reveal variant="royal" className="text-center space-y-2">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8C1D2C]">
                Captured Moments
              </p>
              <h2 className="font-royal-display text-4xl font-semibold text-[#3C0B13]">
                Our Gallery
              </h2>
              <OrnateDivider color="#B98E38" className="w-40 h-5 mx-auto" />
            </Reveal>

            <Reveal variant="royal">
              <GalleryCarousel
                images={invitation.gallery}
                frameClassName="rounded-2xl overflow-hidden border-2 border-[#C9A24B]/55 shadow-lg bg-[#2B1418]"
                buttonClassName="bg-[#4A0E17]/85 text-[#FBF5E9] border border-[#D4AE57]/60 hover:bg-[#4A0E17]"
                activeDotClassName="bg-[#6E1220] w-6"
                dotClassName="bg-[#6E1220]/25 w-2"
                captionClassName="font-royal-display italic text-base text-[#5A2D28] text-center mt-3"
              />
            </Reveal>
          </section>
        )}

        {/* 6. RSVP */}
        {vis.rsvp && (
          <section className="px-5 py-14 bg-[#4A0E17] text-[#FBF5E9]">
            <Reveal variant="royal">
              <RsvpSection
                invitation={invitation}
                guestGreeting={guestGreeting}
                isPreview={isPreview}
                cardClassName="rounded-2xl bg-[#FFFDF8] text-[#2B1418] border border-[#D4AE57]/70 p-5 shadow-2xl"
                headingClassName="font-royal-display text-3xl font-semibold text-[#3C0B13]"
                primaryButtonClassName="bg-[#1B6B40] text-white hover:bg-[#175935]"
                secondaryButtonClassName="bg-[#4A0E17] text-[#FBF5E9] hover:bg-[#3A0A12]"
                inputClassName="w-full min-h-[44px] rounded-xl border border-[#C9A24B]/50 bg-[#FBF8F1] px-3.5 py-2.5 text-base text-[#2B1418] placeholder:text-[#8E7A6F] focus:outline-none focus:ring-2 focus:ring-[#6E1220]"
              />
            </Reveal>
          </section>
        )}

        {/* 7. THINGS TO KNOW */}
        {vis.thingsToKnow && (
          <section className="px-5 py-14 space-y-6 border-b border-[#D4AE57]/30">
            <Reveal variant="royal" className="text-center space-y-2">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8C1D2C]">
                Helpful Notes
              </p>
              <h2 className="font-royal-display text-4xl font-semibold text-[#3C0B13]">
                Things to Know
              </h2>
              <OrnateDivider color="#B98E38" className="w-40 h-5 mx-auto" />
            </Reveal>

            <div className="space-y-3.5">
              {invitation.extras.hashtag && (
                <Reveal variant="royal">
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/40 p-4 flex gap-3.5 items-start">
                    <Hash className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.18em] text-[#8C1D2C] font-semibold">
                        Wedding Hashtag
                      </h3>
                      <p className="font-royal-display text-xl font-semibold text-[#3C0B13] mt-0.5">
                        {invitation.extras.hashtag}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}

              {invitation.extras.weatherNote && (
                <Reveal variant="royal">
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/40 p-4 flex gap-3.5 items-start">
                    <Sun className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.18em] text-[#8C1D2C] font-semibold">
                        Weather
                      </h3>
                      <p className="text-sm text-[#4F3931] leading-relaxed mt-1">
                        {invitation.extras.weatherNote}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}

              {invitation.extras.dressCodeSummary && (
                <Reveal variant="royal">
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/40 p-4 flex gap-3.5 items-start">
                    <Sparkles className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.18em] text-[#8C1D2C] font-semibold">
                        Attire Guide
                      </h3>
                      <p className="text-sm text-[#4F3931] leading-relaxed mt-1">
                        {invitation.extras.dressCodeSummary}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}

              {invitation.extras.stayRecommendations.length > 0 && (
                <Reveal variant="royal">
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/40 p-4 flex gap-3.5 items-start">
                    <Building2 className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-2.5 flex-1">
                      <h3 className="text-xs uppercase tracking-[0.18em] text-[#8C1D2C] font-semibold">
                        Stay Recommendations
                      </h3>
                      {invitation.extras.stayRecommendations.map((stay) => (
                        <div key={stay.name} className="space-y-0.5">
                          <p className="text-sm font-semibold text-[#3C0B13]">{stay.name}</p>
                          <p className="text-xs text-[#5B453C] leading-relaxed">{stay.note}</p>
                          {stay.mapLink && (
                            <a
                              href={stay.mapLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#8C1D2C] underline underline-offset-2 pt-0.5"
                            >
                              View map <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {invitation.extras.parkingNote && (
                <Reveal variant="royal">
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/40 p-4 flex gap-3.5 items-start">
                    <ParkingCircle className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.18em] text-[#8C1D2C] font-semibold">
                        Parking &amp; Valet
                      </h3>
                      <p className="text-sm text-[#4F3931] leading-relaxed mt-1">
                        {invitation.extras.parkingNote}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}

              {invitation.extras.giftNote && (
                <Reveal variant="royal">
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/40 p-4 flex gap-3.5 items-start">
                    <Gift className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.18em] text-[#8C1D2C] font-semibold">
                        A Note on Gifts
                      </h3>
                      <p className="text-sm text-[#4F3931] leading-relaxed mt-1">
                        {invitation.extras.giftNote}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}

              {invitation.extras.customCards.map((card) => (
                <Reveal key={card.id} variant="royal">
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/40 p-4">
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#8C1D2C] font-semibold">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#4F3931] leading-relaxed mt-1">{card.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 10. FOOTER */}
        {vis.footer && (
          <footer className="px-6 py-12 text-center bg-[#33080F] text-[#F1DFBA] space-y-3 pb-20">
            <MandalaMotif className="w-12 h-12 mx-auto opacity-70" stroke="#D4AE57" />
            <p className="font-royal-display text-2xl text-[#FFF4DC]">
              {first} &amp; {second}
            </p>
            <p className="text-xs text-[#DFBC68]/85 tracking-wide">
              With love from both families • We can&apos;t wait to celebrate with you
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#F1DFBA]/60 pt-4">
              Made with Utsav
            </p>
          </footer>
        )}
      </main>

      {/* 9. OPTIONAL BACKGROUND MUSIC */}
      {vis.music && invitation.musicUrl && (
        <MusicPlayer
          src={invitation.musicUrl}
          title={invitation.musicTitle || "Wedding Music"}
          autoPlaySignal={opened && !isPreview}
          disabled={isPreview}
          className="bg-[#4A0E17]/95 text-[#FFF4DC] border-[#D4AE57]/75"
        />
      )}
    </div>
  );
}
