"use client";

import { motion } from "framer-motion";
import { Check, Copy, MapPin, Navigation, TrainFront } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { InvitationConfig } from "@/config/invitation";
import { copyTextSafe } from "@/lib/clipboard";
import { SectionHeader, THAI_EASE } from "./ThaiOrnaments";

export function VenueSection({ venue }: { venue: InvitationConfig["venue"] }) {
  const [copied, setCopied] = useState(false);

  async function handleCopyAddress() {
    const ok = await copyTextSafe(venue.fullAddressSingleLine);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  }

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="relative bg-ivory px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          id="venue-heading"
          sectionLabel={venue.sectionLabel}
          englishSubtitle={venue.englishSubtitle}
          heading={venue.heading}
        />

        {/* ภาพพระอุโบสถและรายละเอียดสถานที่ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: THAI_EASE }}
          className="mt-10 overflow-hidden rounded-[6px] border border-gold-light/75 bg-ivory-soft shadow-[var(--shadow-card)]"
        >
          {/* ภาพพระอุโบสถวัดเชิงคีรี — กรอบทรงตั้งตามสัดส่วนภาพจริง */}
          <div className="bg-cream/45 px-5 pt-8 pb-2 sm:px-10 sm:pt-10">
            <div className="mx-auto max-w-[320px] rounded-[4px] border border-gold-light/85 bg-ivory p-2 shadow-[var(--shadow-soft)] sm:max-w-[360px] sm:p-2.5">
              <div className="relative aspect-[474/843] w-full overflow-hidden rounded-[2px] border border-gold/30 bg-parchment">
                <Image
                  src={venue.imagePath}
                  alt={venue.imageAlt}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 320px, 360px"
                  className="object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>

          {/* ชื่อวัด ที่อยู่ และปุ่มนำทาง */}
          <div className="px-6 py-8 text-center sm:px-10 sm:py-10">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-gold-light/75 bg-cream px-3.5 py-1 font-serif-thai text-xs font-medium tracking-[0.12em] text-gold-deep sm:text-[13px]">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              <span>{venue.hallName}</span>
            </p>
            <h3 className="mt-4 font-serif-thai text-2xl font-semibold leading-[1.4] text-ink sm:text-[1.75rem]">
              {venue.templeName}
            </h3>

            <address className="mx-auto mt-3 max-w-md not-italic text-base leading-[1.85] text-brown">
              {venue.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            {venue.landmarkHint ? (
              <p className="mx-auto mt-3.5 flex max-w-lg items-center justify-center gap-2 text-[14.5px] leading-[1.7] text-brown-soft">
                <TrainFront
                  className="h-4 w-4 shrink-0 text-gold-deep"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>{venue.landmarkHint}</span>
              </p>
            ) : null}

            {/* ปุ่มนำทางและคัดลอกที่อยู่ */}
            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={venue.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-champagne inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
              >
                <Navigation className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{venue.directionsButtonLabel}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                aria-live="polite"
                className="btn-ivory-gold inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-gold-dark" strokeWidth={1.8} aria-hidden="true" />
                    <span>{venue.copiedAddressLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />
                    <span>{venue.copyAddressButtonLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* แผนที่ Google Maps แบบฝัง */}
          <div className="border-t border-gold-light/60 bg-cream/60 p-2.5 sm:p-4">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[4px] border border-gold/30 bg-parchment sm:aspect-[16/8.5]">
              <iframe
                src={venue.googleMapsEmbedUrl}
                title={`แผนที่ ${venue.templeName}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
