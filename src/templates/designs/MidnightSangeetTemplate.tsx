"use client";

import Image from "next/image";
import { Building2, Calendar, Clock, ExternalLink, Gift, Hash, MapPin, ParkingCircle, Shirt, Sparkles } from "lucide-react";
import { useState } from "react";
import type { TemplateProps } from "../types";
import { buildMapsUrl, formatDisplayDate, getCoupleHeadline } from "@/lib/utils";
import { ArtDecoBurst } from "../motifs";
import { CountdownTimer } from "../shared/CountdownTimer";
import { GalleryCarousel } from "../shared/GalleryCarousel";
import { IntroOverlay } from "../shared/IntroOverlay";
import { MusicPlayer } from "../shared/MusicPlayer";
import { ParallaxFrame, Reveal } from "../shared/Reveal";
import { RsvpSection } from "../shared/RsvpSection";

export function MidnightSangeetTemplate({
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
    <div className="relative min-h-dvh w-full bg-[#07070B] text-[#F7F0DE] overflow-x-clip">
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
          panelClassName="bg-gradient-to-b from-[#09090D] via-[#171124] to-[#09090D] text-[#F7F0DE]"
          accentColor="#F2C96B"
          textClassName="font-midnight-display italic font-medium tracking-wide text-[#FFF4D6]"
          sealClassName="bg-[#F2C96B] text-[#0F0B14] shadow-[0_0_32px_rgba(242,201,107,0.45)]"
          eyebrow="A Night Under the Stars"
          buttonLabel="Enter the Evening"
        />
      )}

      <main className="relative mx-auto max-w-[480px] bg-[#0B0912] min-h-dvh border-x border-[#F2C96B]/20 shadow-[0_0_90px_rgba(242,201,107,0.12)] overflow-x-clip">
        {/* Starry subtle dots */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 opacity-60 overflow-hidden" aria-hidden="true">
          {[
            [12, 18], [84, 14], [28, 42], [72, 34], [52, 12], [18, 68], [88, 64], [64, 78], [40, 88],
          ].map(([left, top], i) => (
            <span
              key={i}
              className="twinkle absolute w-1 h-1 rounded-full bg-[#F2C96B]"
              style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * 0.45}s` }}
            />
          ))}
        </div>

        {/* 1. Cinematic Spotlight Cover */}
        {vis.cover && (
          <section className="relative min-h-[min(100dvh,780px)] px-5 py-10 flex flex-col items-center justify-between text-center bg-[radial-gradient(circle_at_50%_20%,rgba(242,201,107,0.18),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(217,108,138,0.14),transparent_45%),#0B0912]">
            <ArtDecoBurst className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 opacity-40" color="#F2C96B" />

            <div className="relative z-10 space-y-2 pt-2">
              {guestGreeting && (
                <p className="inline-block px-4 py-1.5 rounded-full border border-[#F2C96B]/55 bg-[#F2C96B]/10 text-[#F2C96B] text-xs tracking-[0.14em] uppercase">
                  VIP Guest · {guestGreeting}
                </p>
              )}
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#F2C96B]">
                After-Dark Celebration
              </p>
            </div>

            <div className="relative z-10 my-5 w-[82%] max-w-[300px]">
              <div className="p-2 rounded-2xl border border-[#F2C96B]/60 bg-black/50 shadow-[0_0_50px_rgba(242,201,107,0.2)]">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                  <Image
                    src={invitation.coverImageUrl || "/images/gallery-sangeet.jpg"}
                    alt={`${first} and ${second}`}
                    fill
                    priority
                    sizes="(max-width: 480px) 82vw, 300px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0912]/70 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            <div className="relative z-10 space-y-2">
              <h1 className="font-midnight-display italic text-[3rem] sm:text-5xl leading-[1.02] text-[#FFF4D6]">
                {first}
                <span className="block not-italic text-base uppercase tracking-[0.32em] text-[#F2C96B] my-1.5">
                  &amp;
                </span>
                {second}
              </h1>
              <p className="text-xs uppercase tracking-[0.22em] text-[#CFC4AE]">
                {invitation.couple.heroSubtitle || formatDisplayDate(invitation.weddingDate)}
              </p>
            </div>
          </section>
        )}

        {/* 2. Blessings */}
        {vis.blessings && (
          <section className="px-6 py-14 text-center border-y border-[#F2C96B]/20 bg-[#120E1E]">
            <Reveal variant="midnight" className="space-y-4">
              {invitation.families.invocationEnabled && invitation.families.invocationText && (
                <p className="font-devanagari-serif text-xl text-[#F2C96B]">
                  {invitation.families.invocationText}
                </p>
              )}
              <p className="text-xs uppercase tracking-[0.22em] text-[#C8BFA8]">
                {invitation.families.blessingLine}
              </p>
              <div className="space-y-4 pt-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#D96C8A]">{invitation.families.groomParents.label}</p>
                  <p className="font-midnight-display text-2xl text-[#FFF4D6] mt-0.5">
                    {invitation.families.groomParents.mother} &amp; {invitation.families.groomParents.father}
                  </p>
                  {invitation.families.groomParents.grandparents && <p className="text-xs text-[#AFA595] mt-0.5">{invitation.families.groomParents.grandparents}</p>}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#D96C8A]">{invitation.families.brideParents.label}</p>
                  <p className="font-midnight-display text-2xl text-[#FFF4D6] mt-0.5">
                    {invitation.families.brideParents.mother} &amp; {invitation.families.brideParents.father}
                  </p>
                  {invitation.families.brideParents.grandparents && <p className="text-xs text-[#AFA595] mt-0.5">{invitation.families.brideParents.grandparents}</p>}
                </div>
              </div>
              {invitation.families.hostLine && <p className="font-midnight-display italic text-base text-[#F2C96B] pt-1">{invitation.families.hostLine}</p>}
              <p className="text-sm text-[#CFC4AE] leading-relaxed max-w-xs mx-auto pt-1">
                {invitation.families.inviteMessage}
              </p>
            </Reveal>
          </section>
        )}

        {/* 8. Countdown */}
        {vis.countdown && (
          <section className="px-5 py-12 text-center border-b border-[#F2C96B]/20 bg-[radial-gradient(circle_at_center,rgba(242,201,107,0.12),transparent_65%)]">
            <Reveal variant="midnight" className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#F2C96B]">Showtime In</p>
              <CountdownTimer
                targetDate={invitation.weddingDate}
                boxClassName="bg-[#171124] border border-[#F2C96B]/45 rounded-xl px-2 py-3.5 shadow-[0_0_24px_rgba(242,201,107,0.08)]"
                numberClassName="font-midnight-display text-3xl text-[#FFF4D6] tabular-nums leading-none"
                labelClassName="text-[9px] uppercase tracking-[0.2em] text-[#F2C96B] mt-1.5"
                dividerClassName="text-[#F2C96B]/60 text-lg"
              />
            </Reveal>
          </section>
        )}

        {/* 3. Events */}
        {vis.events && invitation.events.length > 0 && (
          <section className="px-5 py-14 space-y-6 border-b border-[#F2C96B]/20">
            <Reveal variant="midnight" className="text-center space-y-1">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D96C8A]">Lineup</p>
              <h2 className="font-midnight-display italic text-4xl text-[#FFF4D6]">The Nights Ahead</h2>
            </Reveal>
            <div className="space-y-4">
              {[...invitation.events]
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((ev, idx) => (
                  <Reveal key={ev.id} variant="midnight" delay={idx * 0.05}>
                    <article className="rounded-2xl bg-[#141020] border border-[#F2C96B]/30 p-5 space-y-3 shadow-[0_0_30px_rgba(0,0,0,0.45)]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2C96B]">
                            {ev.dayLabel} · {formatDisplayDate(ev.date)}
                          </p>
                          <h3 className="font-midnight-display text-3xl text-[#FFF4D6] mt-0.5">{ev.name}</h3>
                        </div>
                        <span className="text-xs font-mono text-[#D96C8A]">0{idx + 1}</span>
                      </div>
                      {ev.description && <p className="text-xs text-[#CFC4AE] leading-relaxed">{ev.description}</p>}
                      <div className="space-y-1 text-sm text-[#DDD3BF]">
                        <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#F2C96B] shrink-0" /> {ev.timeLabel}</p>
                        <p className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#F2C96B] shrink-0 mt-0.5" /> <span>{ev.venue}{ev.address ? <span className="block text-xs text-[#AFA595]">{ev.address}</span> : null}</span></p>
                        {ev.dressCode && <p className="flex items-center gap-2"><Shirt className="w-4 h-4 text-[#D96C8A] shrink-0" /> {ev.dressCode}</p>}
                        <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#D96C8A] shrink-0" /> {formatDisplayDate(ev.date)}</p>
                      </div>
                      <a
                        href={buildMapsUrl(ev)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] w-full rounded-full border border-[#F2C96B]/70 text-[#F2C96B] hover:bg-[#F2C96B] hover:text-[#0B0912] text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition"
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
          <section className="px-5 py-14 space-y-7 border-b border-[#F2C96B]/20 bg-[#0F0B19]">
            <Reveal variant="midnight" className="text-center">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#F2C96B]">Headliners</p>
              <h2 className="font-midnight-display italic text-4xl text-[#FFF4D6]">The Couple</h2>
            </Reveal>
            <div className="space-y-6">
              {[
                { label: "The Groom", p: invitation.couple.groom },
                { label: "The Bride", p: invitation.couple.bride },
              ].map(({ label, p }) => (
                <Reveal key={label} variant="midnight">
                  <div className="rounded-2xl overflow-hidden bg-[#171124] border border-[#F2C96B]/30">
                    <ParallaxFrame distance={10} className="aspect-[3/4] bg-black">
                      <Image src={p.photoUrl} alt={p.fullName} fill loading="lazy" sizes="440px" className="object-cover object-top scale-105" />
                    </ParallaxFrame>
                    <div className="p-5 text-center space-y-1">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#D96C8A]">{label}</p>
                      <h3 className="font-midnight-display text-3xl text-[#FFF4D6]">{p.fullName}</h3>
                      <p className="text-xs text-[#CFC4AE] leading-relaxed">{p.bio}</p>
                      {p.instagram && <p className="text-xs text-[#F2C96B]/85">{p.instagram}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 5. Gallery */}
        {vis.gallery && invitation.gallery.length > 0 && (
          <section className="px-5 py-14 space-y-5 border-b border-[#F2C96B]/20">
            <h2 className="font-midnight-display italic text-4xl text-center text-[#FFF4D6]">Afterglow</h2>
            <GalleryCarousel
              images={invitation.gallery}
              frameClassName="rounded-2xl overflow-hidden border border-[#F2C96B]/45 shadow-[0_0_32px_rgba(242,201,107,0.12)]"
              buttonClassName="bg-[#0B0912]/85 text-[#F2C96B] border border-[#F2C96B]/55 hover:bg-[#0B0912]"
              activeDotClassName="bg-[#F2C96B] w-6"
              dotClassName="bg-[#F2C96B]/30 w-2"
              captionClassName="text-xs uppercase tracking-[0.16em] text-[#CFC4AE] text-center mt-3"
            />
          </section>
        )}

        {/* 6. RSVP */}
        {vis.rsvp && (
          <section className="px-5 py-14 border-b border-[#F2C96B]/20 bg-[#140F22]">
            <Reveal variant="midnight">
              <RsvpSection
                invitation={invitation}
                guestGreeting={guestGreeting}
                isPreview={isPreview}
                cardClassName="rounded-2xl bg-[#1D162E] text-[#FFF4D6] border border-[#F2C96B]/50 p-5 shadow-[0_0_40px_rgba(242,201,107,0.12)]"
                headingClassName="font-midnight-display italic text-3xl text-[#F2C96B]"
                primaryButtonClassName="bg-[#25A25A] text-white"
                secondaryButtonClassName="bg-[#F2C96B] text-[#0B0912]"
                inputClassName="w-full min-h-[44px] rounded-xl border border-[#F2C96B]/35 bg-[#0E0A18] px-3.5 text-base text-[#FFF4D6] placeholder:text-[#8E849C] focus:outline-none focus:ring-2 focus:ring-[#F2C96B]"
              />
            </Reveal>
          </section>
        )}

        {/* 7. Things to know */}
        {vis.thingsToKnow && (
          <section className="px-5 py-14 space-y-3.5">
            <h2 className="font-midnight-display italic text-3xl text-center text-[#FFF4D6] mb-3">Good to Know</h2>
            {[
              invitation.extras.hashtag && { icon: Hash, t: "Hashtag", v: invitation.extras.hashtag },
              invitation.extras.dressCodeSummary && { icon: Sparkles, t: "Attire", v: invitation.extras.dressCodeSummary },
              invitation.extras.weatherNote && { icon: Sparkles, t: "Evening Chill", v: invitation.extras.weatherNote },
              invitation.extras.parkingNote && { icon: ParkingCircle, t: "Parking & Valet", v: invitation.extras.parkingNote },
              invitation.extras.giftNote && { icon: Gift, t: "A Note on Gifts", v: invitation.extras.giftNote },
            ]
              .filter(Boolean)
              .map((row) => {
                const r = row as { icon: typeof Hash; t: string; v: string };
                const Icon = r.icon;
                return (
                  <div key={r.t} className="rounded-xl bg-[#141020] border border-[#F2C96B]/25 p-4 flex gap-3 items-start">
                    <Icon className="w-4 h-4 text-[#F2C96B] shrink-0 mt-1" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#D96C8A] font-semibold">{r.t}</p>
                      <p className="text-sm text-[#DED5C4] mt-0.5 leading-relaxed">{r.v}</p>
                    </div>
                  </div>
                );
              })}

            {invitation.extras.stayRecommendations.length > 0 && (
              <div className="rounded-xl bg-[#141020] border border-[#F2C96B]/25 p-4 space-y-2.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D96C8A] font-semibold flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#F2C96B]" /> Stay Recommendations
                </p>
                {invitation.extras.stayRecommendations.map((s) => (
                  <div key={s.name} className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#FFF4D6]">{s.name}</p>
                    <p className="text-xs text-[#CFC4AE]">{s.note}</p>
                    {s.mapLink && (
                      <a href={s.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-[#F2C96B] underline underline-offset-2 pt-0.5">
                        View map <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}

            {invitation.extras.customCards.map((card) => (
              <div key={card.id} className="rounded-xl bg-[#141020] border border-[#F2C96B]/25 p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D96C8A] font-semibold">{card.title}</p>
                <p className="text-sm text-[#DED5C4] mt-0.5 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </section>
        )}

        {vis.footer && (
          <footer className="px-6 py-12 pb-20 text-center bg-[#060509] border-t border-[#F2C96B]/20 space-y-2">
            <p className="font-midnight-display italic text-3xl text-[#F2C96B]">{first} &amp; {second}</p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#A89E8E] pt-2">Made with Utsav</p>
          </footer>
        )}
      </main>

      {vis.music && invitation.musicUrl && (
        <MusicPlayer
          src={invitation.musicUrl}
          title={invitation.musicTitle}
          autoPlaySignal={opened && !isPreview}
          disabled={isPreview}
          className="bg-[#171124] text-[#F2C96B] border-[#F2C96B]/70"
        />
      )}
    </div>
  );
}
