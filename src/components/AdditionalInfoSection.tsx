"use client";

import { motion } from "framer-motion";
import { Car, Info, Shirt } from "lucide-react";
import type { InfoIconKey, InvitationConfig } from "@/config/invitation";
import { SectionHeader, THAI_EASE } from "./ThaiOrnaments";

const ICON_MAP: Record<InfoIconKey, typeof Shirt> = {
  dress: Shirt,
  parking: Car,
  notes: Info,
};

export function AdditionalInfoSection({
  section,
  items,
}: {
  section: InvitationConfig["additionalInfoSection"];
  items: InvitationConfig["additionalInfo"];
}) {
  const isOddThree = items.length === 3;

  return (
    <section
      id="info"
      aria-labelledby="info-heading"
      className="relative border-t border-gold-light/50 bg-cream/58 px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className={isOddThree ? "mx-auto max-w-5xl" : "mx-auto max-w-4xl"}>
        <SectionHeader
          id="info-heading"
          sectionLabel={section.sectionLabel}
          englishSubtitle={section.englishSubtitle}
          heading={section.heading}
          subheading={section.subheading}
        />

        <div
          className={
            isOddThree
              ? "mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
              : "mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2"
          }
        >
          {items.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            const spanClass =
              isOddThree && index === items.length - 1
                ? "md:col-span-2 lg:col-span-1"
                : "";
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.72,
                  delay: index * 0.08,
                  ease: THAI_EASE,
                }}
                className={`group relative flex h-full flex-col rounded-[6px] border border-gold-light/70 bg-ivory/95 p-6 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 hover:shadow-[var(--shadow-card)] sm:p-7 ${spanClass}`}
              >
                <div
                  className="pointer-events-none absolute inset-[5px] rounded-[3px] border border-gold/18 transition-colors duration-300 group-hover:border-gold/35"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-light bg-cream text-gold-deep ring-1 ring-gold/25 ring-offset-2 ring-offset-ivory transition-colors duration-300 group-hover:border-gold group-hover:bg-gold-pale/65">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <h3 className="font-serif-thai text-lg font-semibold leading-[1.4] text-ink sm:text-[1.2rem]">
                      {item.title}
                    </h3>
                    <p className="font-display-latin text-sm italic tracking-[0.12em] text-brown-soft">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="relative z-10 mt-5 space-y-2.5 text-[15.5px] leading-[1.82] text-brown">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span
                        className="mt-[0.72rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* แถบสีแนะนำสำหรับการแต่งกาย */}
                {item.swatches && item.swatches.length > 0 ? (
                  <div className="relative z-10 mt-5 border-t border-gold-light/55 pt-4">
                    <p className="mb-2.5 text-xs font-medium tracking-[0.1em] text-brown-soft">
                      โทนสีแนะนำ
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {item.swatches.map((swatch) => (
                        <div
                          key={swatch.name}
                          className="flex items-center gap-1.5"
                        >
                          <span
                            className="h-5 w-5 rounded-full border border-gold/45 shadow-inner"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <span className="text-[13px] text-brown">
                            {swatch.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
