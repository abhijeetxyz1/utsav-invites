"use client";

import Image from "next/image";
import { Building2, Calendar, Clock, ExternalLink, Gift, Hash, MapPin, ParkingCircle, Shirt, Sparkles, Sun } from "lucide-react";
import { useState } from "react";
import type { TemplateProps } from "../types";
import { buildMapsUrl, formatDisplayDate, getCoupleHeadline } from "@/lib/utils";
import { JharokhaArchSvg, OrnateDivider } from "../motifs";
import { CountdownTimer } from "../shared/CountdownTimer";
import { GalleryCarousel } from "../shared/GalleryCarousel";
import { IntroOverlay } from "../shared/IntroOverlay";
import { MusicPlayer } from "../shared/MusicPlayer";
import { ParallaxFrame, Reveal } from "../shared/Reveal";
import { RsvpSection } from "../shared/RsvpSection";

export function RajasthaniPalaceTemplate({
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
    <div className="relative min-h-dvh w-full bg-[#F4E6D3] text-[#2F241E] overflow-x-clip paper-grain">
      {vis.cover && !skipIntro && (
        <IntroOverlay
          opened={opened}
          onOpen={() => {
            setOpened(true);
            onOpen?.();
          }}
          style={invitation.settings.introStyle === "minimal" ? "curtain" : invitation.settings.introStyle}
          first={first}
          second={second}
          subtitle={invitation.couple.heroSubtitle}
          guestGreeting={guestGreeting}
          contained={isPreview}
          panelClassName="bg-[#9E3D27] text-[#FDF2E2]"
          accentColor="#E3B36D"
          textClassName="font-palace-display font-semibold tracking-wider uppercase"
          sealClassName="bg-[#E3B36D] text-[#3B1910]"
          eyebrow="Padharo Mhare Des"
          buttonLabel="Open Palace Gates"
        />
      )}

      <main className="relative mx-auto max-w-[480px] bg-[#F6EBDC] min-h-dvh shadow-[0_0_70px_rgba(120,52,32,0.18)] border-x border-[#D4A15C]/45 overflow-x-clip">
        {/* 1. Jharokha Palace Cover */}
        {vis.cover && (
          <section className="relative bg-[#8F3420] text-[#FBF0DF] pt-8 pb-0 px-5 text-center overflow-hidden">
            <div className="space-y-2 pb-5">
              {guestGreeting && (
                <p className="inline-block px-4 py-1 rounded-full border border-[#E3B36D]/60 bg-[#6B2314]/50 text-[#F7DFB4] text-xs tracking-[0.14em]">
                  Dear {guestGreeting}
                </p>
              )}
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#F2CA8B]">
                Royal Heritage Celebration
              </p>
              <h1 className="font-palace-display text-4xl sm:text-[2.8rem] font-semibold tracking-[0.06em] uppercase leading-tight pt-1">
                {first}
                <span className="block font-royal-display italic text-xl font-normal lowercase text-[#F2CA8B] my-0.5">
                  weds
                </span>
                {second}
              </h1>
              <p className="text-xs uppercase tracking-[0.2em] text-[#F5DEC0]/85">
                {invitation.couple.heroSubtitle || formatDisplayDate(invitation.weddingDate)}
              </p>
            </div>

            {/* Scalloped Jharokha Arch Photo */}
            <div className="relative mx-auto w-[86%] max-w-[310px] p-2 pb-0 rounded-t-[999px] border-t-2 border-x-2 border-[#E3B36D]/80 bg-[#6E2516]/60">
              <div className="relative aspect-[3/4] rounded-t-[999px] overflow-hidden">
                <Image
                  src={invitation.coverImageUrl || "/images/gallery-palace.jpg"}
                  alt={`${first} and ${second}`}
                  fill
                  priority
                  sizes="(max-width: 480px) 86vw, 310px"
                  className="object-cover"
                />
              </div>
            </div>
            <JharokhaArchSvg className="w-[calc(100%+2.5rem)] -mx-5 h-14 -mt-3 block" stroke="#D4A15C" fill="#F6EBDC" />
          </section>
        )}

        {/* 2. Blessings */}
        {vis.blessings && (
          <section className="px-6 py-12 text-center border-b border-[#D4A15C]/40">
            <Reveal variant="palace" className="space-y-4">
              {invitation.families.invocationEnabled && invitation.families.invocationText && (
                <p className="font-devanagari-serif text-xl sm:text-2xl font-semibold text-[#9E3D27]">
                  {invitation.families.invocationText}
                </p>
              )}
              <p className="text-xs uppercase tracking-[0.2em] text-[#7A5437]">
                {invitation.families.blessingLine}
              </p>
              <OrnateDivider color="#B84A32" className="w-40 h-5 mx-auto" />
              <div className="space-y-4 pt-1">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E3D27]">{invitation.families.groomParents.label}</p>
                  <p className="font-palace-display text-lg font-semibold mt-0.5">
                    {invitation.families.groomParents.mother} &amp; {invitation.families.groomParents.father}
                  </p>
                  {invitation.families.groomParents.grandparents && (
                    <p className="text-xs text-[#6B4E3E] mt-0.5">{invitation.families.groomParents.grandparents}</p>
                  )}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E3D27]">{invitation.families.brideParents.label}</p>
                  <p className="font-palace-display text-lg font-semibold mt-0.5">
                    {invitation.families.brideParents.mother} &amp; {invitation.families.brideParents.father}
                  </p>
                  {invitation.families.brideParents.grandparents && (
                    <p className="text-xs text-[#6B4E3E] mt-0.5">{invitation.families.brideParents.grandparents}</p>
                  )}
                </div>
              </div>
              {invitation.families.hostLine && (
                <p className="font-palace-display text-sm tracking-wide text-[#9E3D27] pt-1">{invitation.families.hostLine}</p>
              )}
              <p className="text-sm text-[#4F3B30] leading-relaxed max-w-xs mx-auto pt-1">
                {invitation.families.inviteMessage}
              </p>
            </Reveal>
          </section>
        )}

        {/* 8. Countdown */}
        {vis.countdown && (
          <section className="px-5 py-11 bg-[#2F241E] text-[#F6EBDC] text-center">
            <Reveal variant="palace" className="space-y-4">
              <p className="font-palace-display text-xs uppercase tracking-[0.28em] text-[#E3B36D]">
                The Royal Muhurat Approaches
              </p>
              <CountdownTimer
                targetDate={invitation.weddingDate}
                boxClassName="bg-[#433329] border border-[#D4A15C]/50 rounded-t-2xl rounded-b-md px-2 py-3.5"
                numberClassName="font-palace-display text-2xl sm:text-3xl font-semibold text-[#F8E2BC] tabular-nums leading-none"
                labelClassName="text-[9px] uppercase tracking-[0.18em] text-[#D9B684] mt-1.5"
                dividerClassName="text-[#D4A15C]/70 text-lg"
              />
            </Reveal>
          </section>
        )}

        {/* 3. Events */}
        {vis.events && invitation.events.length > 0 && (
          <section className="px-5 py-14 space-y-6 border-b border-[#D4A15C]/40">
            <Reveal variant="palace" className="text-center space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9E3D27]">Celebrations</p>
              <h2 className="font-palace-display text-3xl uppercase tracking-wider text-[#2F241E]">
                Palace Itinerary
              </h2>
              <OrnateDivider color="#B84A32" className="w-40 h-5 mx-auto" />
            </Reveal>

            <div className="space-y-4">
              {[...invitation.events]
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((ev, idx) => (
                  <Reveal key={ev.id} variant="palace" delay={idx * 0.05}>
                    <article className="rounded-t-[28px] rounded-b-xl bg-[#FFF9F0] border border-[#C98A55]/55 p-5 shadow-xs space-y-3">
                      <div className="border-b border-[#D4A15C]/30 pb-2.5">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E3D27] font-semibold">
                          {ev.dayLabel} • {formatDisplayDate(ev.date)}
                        </p>
                        <h3 className="font-palace-display text-2xl text-[#2F241E] mt-0.5">{ev.name}</h3>
                      </div>
                      {ev.description && <p className="text-xs text-[#5E483A] leading-relaxed">{ev.description}</p>}
                      <dl className="space-y-1.5 text-sm text-[#49372D]">
                        <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#B84A32] shrink-0" /><span>{formatDisplayDate(ev.date)}</span></div>
                        <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#B84A32] shrink-0" /><span>{ev.timeLabel}</span></div>
                        <div className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#B84A32] shrink-0 mt-0.5" /><span><strong>{ev.venue}</strong>{ev.address ? <span className="block text-xs text-[#6B4E3E]">{ev.address}</span> : null}</span></div>
                        {ev.dressCode && <div className="flex items-center gap-2"><Shirt className="w-4 h-4 text-[#B84A32] shrink-0" /><span>{ev.dressCode}</span></div>}
                      </dl>
                      <a
                        href={buildMapsUrl(ev)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] w-full rounded-full bg-[#B84A32] text-[#FDF2E2] hover:bg-[#9E3D27] text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition"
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
          <section className="px-5 py-14 space-y-7 bg-[#EEDCC4]/65 border-b border-[#D4A15C]/40">
            <Reveal variant="palace" className="text-center space-y-2">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9E3D27]">The Couple</p>
              <h2 className="font-palace-display text-3xl uppercase tracking-wider">Bride &amp; Groom</h2>
            </Reveal>
            <div className="space-y-6">
              {[
                { role: "Groom", p: invitation.couple.groom },
                { role: "Bride", p: invitation.couple.bride },
              ].map(({ role, p }) => (
                <Reveal key={role} variant="palace">
                  <div className="bg-[#FFF9F0] border border-[#D4A15C]/60 rounded-t-[999px] rounded-b-2xl p-3 text-center space-y-3">
                    <ParallaxFrame distance={10} className="aspect-[3/4] rounded-t-[999px] rounded-b-lg bg-[#E4CFAF]">
                      <Image src={p.photoUrl} alt={p.fullName} fill loading="lazy" sizes="440px" className="object-cover object-top scale-105" />
                    </ParallaxFrame>
                    <div className="pb-2 px-2 space-y-1">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E3D27]">{role}</p>
                      <h3 className="font-palace-display text-2xl">{p.fullName}</h3>
                      <p className="text-xs text-[#574134] leading-relaxed">{p.bio}</p>
                      {p.instagram && <p className="text-xs text-[#9E3D27]/85">{p.instagram}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 5. Gallery */}
        {vis.gallery && invitation.gallery.length > 0 && (
          <section className="px-5 py-14 space-y-6 border-b border-[#D4A15C]/40">
            <h2 className="font-palace-display text-3xl uppercase tracking-wider text-center">Palace Moments</h2>
            <GalleryCarousel
              images={invitation.gallery}
              frameClassName="rounded-t-[28px] rounded-b-xl overflow-hidden border-2 border-[#C98A55]/60 shadow-md"
              buttonClassName="bg-[#9E3D27]/90 text-[#FDF2E2] hover:bg-[#8A321F]"
              activeDotClassName="bg-[#B84A32] w-6"
              dotClassName="bg-[#B84A32]/30 w-2"
              captionClassName="text-sm italic text-[#6B4A34] text-center mt-3"
            />
          </section>
        )}

        {/* 6. RSVP */}
        {vis.rsvp && (
          <section className="px-5 py-14 bg-[#8F3420]">
            <Reveal variant="palace">
              <RsvpSection
                invitation={invitation}
                guestGreeting={guestGreeting}
                isPreview={isPreview}
                cardClassName="rounded-t-[28px] rounded-b-xl bg-[#FFF9F0] border border-[#E3B36D] p-5 shadow-xl"
                headingClassName="font-palace-display text-2xl uppercase tracking-wide text-[#2F241E]"
                primaryButtonClassName="bg-[#1B6B40] text-white"
                secondaryButtonClassName="bg-[#9E3D27] text-[#FDF2E2]"
                inputClassName="w-full min-h-[44px] rounded-xl border border-[#C9A070] bg-white px-3.5 text-base focus:outline-none focus:ring-2 focus:ring-[#9E3D27]"
              />
            </Reveal>
          </section>
        )}

        {/* 7. Things to know */}
        {vis.thingsToKnow && (
          <section className="px-5 py-14 space-y-3.5">
            <h2 className="font-palace-display text-2xl uppercase tracking-wider text-center mb-4">Things to Know</h2>
            {[
              invitation.extras.hashtag && { icon: Hash, t: "Hashtag", v: invitation.extras.hashtag },
              invitation.extras.weatherNote && { icon: Sun, t: "Weather", v: invitation.extras.weatherNote },
              invitation.extras.dressCodeSummary && { icon: Sparkles, t: "Attire", v: invitation.extras.dressCodeSummary },
              invitation.extras.parkingNote && { icon: ParkingCircle, t: "Parking", v: invitation.extras.parkingNote },
              invitation.extras.giftNote && { icon: Gift, t: "Gifts", v: invitation.extras.giftNote },
            ]
              .filter(Boolean)
              .map((row) => {
                const r = row as { icon: typeof Hash; t: string; v: string };
                const Icon = r.icon;
                return (
                  <div key={r.t} className="rounded-xl bg-[#FFF9F0] border border-[#D4A15C]/50 p-4 flex gap-3 items-start">
                    <Icon className="w-4 h-4 text-[#B84A32] shrink-0 mt-1" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E3D27] font-semibold">{r.t}</p>
                      <p className="text-sm text-[#49372D] mt-0.5 leading-relaxed">{r.v}</p>
                    </div>
                  </div>
                );
              })}

            {invitation.extras.stayRecommendations.length > 0 && (
              <div className="rounded-xl bg-[#FFF9F0] border border-[#D4A15C]/50 p-4 space-y-2.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E3D27] font-semibold flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#B84A32]" /> Stay Recommendations
                </p>
                {invitation.extras.stayRecommendations.map((s) => (
                  <div key={s.name} className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#2F241E]">{s.name}</p>
                    <p className="text-xs text-[#5E483A]">{s.note}</p>
                    {s.mapLink && (
                      <a href={s.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-[#9E3D27] underline underline-offset-2 pt-0.5">
                        View map <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}

            {invitation.extras.customCards.map((card) => (
              <div key={card.id} className="rounded-xl bg-[#FFF9F0] border border-[#D4A15C]/50 p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E3D27] font-semibold">{card.title}</p>
                <p className="text-sm text-[#49372D] mt-0.5 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </section>
        )}

        {vis.footer && (
          <footer className="px-6 py-12 pb-20 text-center bg-[#2F241E] text-[#F6EBDC] space-y-2">
            <p className="font-palace-display text-2xl tracking-wider uppercase">{first} &amp; {second}</p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#E3B36D]/75 pt-2">Made with Utsav</p>
          </footer>
        )}
      </main>

      {vis.music && invitation.musicUrl && (
        <MusicPlayer
          src={invitation.musicUrl}
          title={invitation.musicTitle}
          autoPlaySignal={opened && !isPreview}
          disabled={isPreview}
          className="bg-[#8F3420] text-[#FDF2E2] border-[#E3B36D]"
        />
      )}
    </div>
  );
}
