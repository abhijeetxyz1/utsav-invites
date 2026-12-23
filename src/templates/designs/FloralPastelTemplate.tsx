"use client";

import Image from "next/image";
import { Building2, Calendar, Clock, ExternalLink, Gift, Hash, Heart, MapPin, ParkingCircle, Shirt, Sparkles, Sun } from "lucide-react";
import { useState } from "react";
import type { TemplateProps } from "../types";
import { buildMapsUrl, formatDisplayDate, getCoupleHeadline } from "@/lib/utils";
import { BotanicalSprig } from "../motifs";
import { CountdownTimer } from "../shared/CountdownTimer";
import { GalleryCarousel } from "../shared/GalleryCarousel";
import { IntroOverlay } from "../shared/IntroOverlay";
import { MusicPlayer } from "../shared/MusicPlayer";
import { ParallaxFrame, Reveal } from "../shared/Reveal";
import { RsvpSection } from "../shared/RsvpSection";

export function FloralPastelTemplate({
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
    <div className="relative min-h-dvh w-full bg-[#FFF9F7] text-[#3A2F31] overflow-x-clip font-floral-serif">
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
          panelClassName="bg-gradient-to-b from-[#FBECEF] via-[#FFF9F7] to-[#EFF4EF] text-[#3A2F31]"
          accentColor="#C47882"
          textClassName="font-floral-script text-5xl sm:text-6xl font-normal text-[#8E4B56]"
          sealClassName="bg-[#C47882] text-white"
          eyebrow="You Are Invited"
          buttonLabel="Open Envelope"
        />
      )}

      <main className="relative mx-auto max-w-[480px] bg-[#FFF9F7] min-h-dvh shadow-[0_0_70px_rgba(142,75,86,0.1)] overflow-x-clip">
        {/* Soft watercolor radial washes */}
        {vis.cover && (
          <section className="relative min-h-[min(100dvh,780px)] px-6 py-10 flex flex-col items-center justify-between text-center overflow-hidden bg-[radial-gradient(circle_at_15%_18%,rgba(232,188,195,0.45),transparent_48%),radial-gradient(circle_at_88%_78%,rgba(176,200,179,0.42),transparent_46%),#FFF9F7]">
            <BotanicalSprig className="w-44 h-20 opacity-85" petalColor="#D48D96" leafColor="#78927B" />

            <div className="space-y-2 z-10">
              {guestGreeting && (
                <p className="inline-block px-4 py-1.5 rounded-full bg-white/80 border border-[#DFB5BA] text-[#8E4B56] text-xs font-medium tracking-wide shadow-xs">
                  Dear {guestGreeting}
                </p>
              )}
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#6A816C] font-sans font-medium">
                Celebrate Love With Us
              </p>
              <h1 className="font-floral-script text-[3.5rem] sm:text-6xl leading-[0.95] text-[#8E4B56] pt-1">
                {first}
                <span className="block font-floral-serif italic text-lg text-[#6A816C] my-1">&amp;</span>
                {second}
              </h1>
            </div>

            <div className="relative w-[82%] max-w-[290px] my-5">
              <div className="p-2.5 rounded-full bg-white/80 border border-[#E7C7CB] shadow-[0_16px_44px_rgba(142,75,86,0.14)]">
                <div className="relative aspect-[3/4] rounded-full overflow-hidden">
                  <Image
                    src={invitation.coverImageUrl || "/images/gallery-floral.jpg"}
                    alt={`${first} and ${second}`}
                    fill
                    priority
                    sizes="(max-width: 480px) 82vw, 290px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2 z-10">
              <p className="text-xs font-sans uppercase tracking-[0.22em] text-[#6E5458]">
                {invitation.couple.heroSubtitle || formatDisplayDate(invitation.weddingDate)}
              </p>
              <BotanicalSprig className="w-36 h-16 mx-auto opacity-80 -scale-y-100" petalColor="#D48D96" leafColor="#78927B" />
            </div>
          </section>
        )}

        {/* Blessings */}
        {vis.blessings && (
          <section className="px-6 py-14 text-center bg-white/75 border-y border-[#F0DFE2]">
            <Reveal variant="floral" className="space-y-4">
              {invitation.families.invocationEnabled && invitation.families.invocationText && (
                <p className="font-devanagari-serif text-xl text-[#8E4B56]">
                  {invitation.families.invocationText}
                </p>
              )}
              <p className="text-xs font-sans uppercase tracking-[0.2em] text-[#6A816C]">
                {invitation.families.blessingLine}
              </p>
              <BotanicalSprig className="w-36 h-16 mx-auto" petalColor="#D48D96" leafColor="#78927B" />

              <div className="space-y-5 pt-2">
                <div>
                  <p className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A6A72]">
                    {invitation.families.groomParents.label}
                  </p>
                  <p className="text-xl font-medium text-[#3A2F31] mt-1">
                    {invitation.families.groomParents.mother} &amp; {invitation.families.groomParents.father}
                  </p>
                  {invitation.families.groomParents.grandparents && (
                    <p className="text-xs text-[#7B666A] mt-0.5">{invitation.families.groomParents.grandparents}</p>
                  )}
                </div>

                <Heart className="w-4 h-4 mx-auto text-[#C87D87]" aria-hidden="true" />

                <div>
                  <p className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A6A72]">
                    {invitation.families.brideParents.label}
                  </p>
                  <p className="text-xl font-medium text-[#3A2F31] mt-1">
                    {invitation.families.brideParents.mother} &amp; {invitation.families.brideParents.father}
                  </p>
                  {invitation.families.brideParents.grandparents && (
                    <p className="text-xs text-[#7B666A] mt-0.5">{invitation.families.brideParents.grandparents}</p>
                  )}
                </div>
              </div>

              <p className="italic text-base text-[#8E4B56] pt-3">{invitation.families.hostLine}</p>
              <p className="text-sm font-sans text-[#5A484C] leading-relaxed max-w-xs mx-auto">
                {invitation.families.inviteMessage}
              </p>
            </Reveal>
          </section>
        )}

        {/* Countdown */}
        {vis.countdown && (
          <section className="px-5 py-12 text-center bg-[#F3F7F3] border-b border-[#DCE7DD]">
            <Reveal variant="floral" className="space-y-4">
              <p className="font-floral-script text-4xl text-[#5F7B62]">Until we say I do</p>
              <CountdownTimer
                targetDate={invitation.weddingDate}
                boxClassName="bg-white border border-[#D8E5D9] rounded-2xl px-2 py-3.5 shadow-xs"
                numberClassName="font-floral-serif text-3xl font-medium text-[#3E5841] tabular-nums leading-none"
                labelClassName="text-[10px] font-sans uppercase tracking-[0.16em] text-[#6E8670] mt-1.5"
                dividerClassName="text-[#C87D87] text-lg"
              />
            </Reveal>
          </section>
        )}

        {/* Events */}
        {vis.events && invitation.events.length > 0 && (
          <section className="px-5 py-14 space-y-7">
            <Reveal variant="floral" className="text-center space-y-1">
              <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#6A816C]">Schedule</p>
              <h2 className="font-floral-script text-5xl text-[#8E4B56]">Wedding Events</h2>
            </Reveal>

            <div className="space-y-4">
              {[...invitation.events]
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((ev, idx) => (
                  <Reveal key={ev.id} variant="floral" delay={idx * 0.05}>
                    <article className="rounded-[28px] bg-white border border-[#EFDCE0] p-5 shadow-[0_8px_24px_rgba(142,75,86,0.06)] space-y-3">
                      <div className="text-center pb-2 border-b border-[#F5E6E9]">
                        <p className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#6A816C]">
                          {ev.dayLabel} • {formatDisplayDate(ev.date)}
                        </p>
                        <h3 className="font-floral-script text-4xl text-[#8E4B56] mt-0.5">{ev.name}</h3>
                      </div>

                      {ev.description && (
                        <p className="text-xs font-sans text-[#685458] text-center leading-relaxed">
                          {ev.description}
                        </p>
                      )}

                      <dl className="space-y-1.5 text-sm font-sans text-[#48383B]">
                        <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#C47882] shrink-0" /><span>{ev.timeLabel}</span></div>
                        <div className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#C47882] shrink-0 mt-0.5" /><span><strong>{ev.venue}</strong>{ev.address ? ` — ${ev.address}` : ""}</span></div>
                        {ev.dressCode && <div className="flex items-center gap-2"><Shirt className="w-4 h-4 text-[#7D9380] shrink-0" /><span>{ev.dressCode}</span></div>}
                        <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#7D9380] shrink-0" /><span>{formatDisplayDate(ev.date)}</span></div>
                      </dl>

                      <a
                        href={buildMapsUrl(ev)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] w-full rounded-full bg-[#FBECEF] hover:bg-[#F5DCE1] text-[#8E4B56] text-xs font-sans font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition"
                      >
                        <MapPin className="w-3.5 h-3.5" /> See the Route <ExternalLink className="w-3 h-3" />
                      </a>
                    </article>
                  </Reveal>
                ))}
            </div>
          </section>
        )}

        {/* Couple */}
        {vis.couple && (
          <section className="px-5 py-14 space-y-7 bg-[radial-gradient(circle_at_top,#FBECEF,transparent_60%),#FFF9F7] border-y border-[#F0DFE2]">
            <Reveal variant="floral" className="text-center space-y-2">
              <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#6A816C]">Our Story</p>
              <h2 className="font-floral-script text-5xl text-[#8E4B56]">Bride &amp; Groom</h2>
              {invitation.couple.loveNote && (
                <p className="italic text-sm text-[#614D51] max-w-xs mx-auto pt-1 leading-relaxed">
                  &ldquo;{invitation.couple.loveNote}&rdquo;
                </p>
              )}
            </Reveal>

            <div className="space-y-6">
              {[
                { role: "The Groom", p: invitation.couple.groom },
                { role: "The Bride", p: invitation.couple.bride },
              ].map(({ role, p }, idx) => (
                <Reveal key={role} variant="floral" delay={idx * 0.08}>
                  <div className="rounded-[32px] bg-white p-3.5 border border-[#EED9DD] shadow-xs text-center space-y-3">
                    <ParallaxFrame distance={10} className="aspect-[3/4] rounded-[26px] bg-[#F7ECEE]">
                      <Image src={p.photoUrl} alt={p.fullName} fill loading="lazy" sizes="440px" className="object-cover object-top scale-105" />
                    </ParallaxFrame>
                    <div className="px-2 pb-2 space-y-1">
                      <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#6A816C]">{role}</p>
                      <h3 className="font-floral-script text-4xl text-[#8E4B56]">{p.fullName}</h3>
                      <p className="text-xs font-sans text-[#635054] leading-relaxed">{p.bio}</p>
                      {p.instagram && <p className="text-xs font-sans text-[#8E4B56]/80 pt-0.5">{p.instagram}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Gallery */}
        {vis.gallery && invitation.gallery.length > 0 && (
          <section className="px-5 py-14 space-y-6">
            <Reveal variant="floral" className="text-center">
              <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#6A816C]">Memories</p>
              <h2 className="font-floral-script text-5xl text-[#8E4B56]">Sweet Moments</h2>
            </Reveal>
            <Reveal variant="floral">
              <GalleryCarousel
                images={invitation.gallery}
                frameClassName="rounded-[28px] overflow-hidden border-4 border-white shadow-[0_14px_38px_rgba(142,75,86,0.14)]"
                buttonClassName="bg-white/90 text-[#8E4B56] hover:bg-white shadow"
                activeDotClassName="bg-[#C47882] w-6"
                dotClassName="bg-[#C47882]/30 w-2"
                captionClassName="italic text-sm text-[#6E5458] text-center mt-3"
              />
            </Reveal>
          </section>
        )}

        {/* RSVP */}
        {vis.rsvp && (
          <section className="px-5 py-14 bg-[#FBECEF]/75 border-y border-[#F0D5DB]">
            <Reveal variant="floral">
              <RsvpSection
                invitation={invitation}
                guestGreeting={guestGreeting}
                isPreview={isPreview}
                cardClassName="rounded-[28px] bg-white border border-[#ECCFD5] p-5 shadow-md font-sans"
                headingClassName="font-floral-script text-4xl font-normal text-[#8E4B56]"
                primaryButtonClassName="bg-[#5E8262] text-white hover:opacity-95"
                secondaryButtonClassName="bg-[#B86A75] text-white hover:opacity-95"
                inputClassName="w-full min-h-[44px] rounded-2xl border border-[#E7CDD2] bg-[#FFFDFD] px-3.5 text-base focus:outline-none focus:ring-2 focus:ring-[#C47882]"
              />
            </Reveal>
          </section>
        )}

        {/* Things to know */}
        {vis.thingsToKnow && (
          <section className="px-5 py-14 space-y-4">
            <Reveal variant="floral" className="text-center mb-4">
              <h2 className="font-floral-script text-5xl text-[#8E4B56]">Notes for Guests</h2>
            </Reveal>
            {[
              invitation.extras.hashtag && { icon: Hash, label: "Hashtag", value: invitation.extras.hashtag },
              invitation.extras.weatherNote && { icon: Sun, label: "Weather", value: invitation.extras.weatherNote },
              invitation.extras.dressCodeSummary && { icon: Sparkles, label: "Attire", value: invitation.extras.dressCodeSummary },
              invitation.extras.parkingNote && { icon: ParkingCircle, label: "Parking", value: invitation.extras.parkingNote },
              invitation.extras.giftNote && { icon: Gift, label: "Gifts", value: invitation.extras.giftNote },
            ]
              .filter(Boolean)
              .map((row) => {
                const r = row as { icon: typeof Hash; label: string; value: string };
                const Icon = r.icon;
                return (
                  <Reveal key={r.label} variant="floral">
                    <div className="rounded-2xl bg-white border border-[#F0DFE2] p-4 flex gap-3 items-start font-sans">
                      <Icon className="w-4 h-4 text-[#C47882] shrink-0 mt-1" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#6A816C] font-semibold">{r.label}</p>
                        <p className="text-sm text-[#4A3A3D] leading-relaxed mt-0.5">{r.value}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

            {invitation.extras.stayRecommendations.length > 0 && (
              <Reveal variant="floral">
                <div className="rounded-2xl bg-white border border-[#F0DFE2] p-4 font-sans space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#6A816C] font-semibold flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#C47882]" /> Stay Options
                  </p>
                  {invitation.extras.stayRecommendations.map((s) => (
                    <div key={s.name} className="text-sm space-y-0.5">
                      <p className="font-semibold text-[#3A2F31]">{s.name}</p>
                      <p className="text-xs text-[#6A565A]">{s.note}</p>
                      {s.mapLink && (
                        <a
                          href={s.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#8E4B56] underline underline-offset-2 pt-0.5"
                        >
                          View map <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {invitation.extras.customCards.map((card) => (
              <Reveal key={card.id} variant="floral">
                <div className="rounded-2xl bg-white border border-[#F0DFE2] p-4 font-sans">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#6A816C] font-semibold">{card.title}</p>
                  <p className="text-sm text-[#4A3A3D] leading-relaxed mt-0.5">{card.body}</p>
                </div>
              </Reveal>
            ))}
          </section>
        )}

        {vis.footer && (
          <footer className="px-6 py-12 pb-20 text-center bg-[#F3F7F3] space-y-2">
            <BotanicalSprig className="w-32 h-14 mx-auto opacity-80" petalColor="#D48D96" leafColor="#78927B" />
            <p className="font-floral-script text-4xl text-[#8E4B56]">{first} &amp; {second}</p>
            <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#6A816C] pt-2">
              Made with Utsav
            </p>
          </footer>
        )}
      </main>

      {vis.music && invitation.musicUrl && (
        <MusicPlayer
          src={invitation.musicUrl}
          title={invitation.musicTitle}
          autoPlaySignal={opened && !isPreview}
          disabled={isPreview}
          className="bg-white/95 text-[#8E4B56] border-[#DFB5BA]"
        />
      )}
    </div>
  );
}
