"use client";

import { motion } from "framer-motion";
import type { InvitationConfig } from "@/config/invitation";
import {
  GoldDivider,
  LotusCrest,
  SectionHeader,
  THAI_EASE,
  ThaiBorderCard,
} from "./ThaiOrnaments";

export function InvitationSection({
  invitation,
}: {
  invitation: InvitationConfig["invitation"];
}) {
  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="relative bg-ivory px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          id="invitation-heading"
          sectionLabel={invitation.sectionLabel}
          englishSubtitle={invitation.englishSubtitle}
          heading={invitation.heading}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.85, ease: THAI_EASE }}
          className="mt-10"
        >
          <ThaiBorderCard className="px-6 py-10 sm:px-12 sm:py-14">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-serif-thai text-base font-medium leading-[1.7] text-gold-dark sm:text-[1.125rem]">
                {invitation.salutation}
              </p>

              <div className="mt-7 space-y-5 text-[16.5px] leading-[1.98] text-brown sm:text-[17.5px]">
                {invitation.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* กล่องสรุปข้อมูลนาค */}
              <div className="mx-auto mt-9 max-w-lg rounded-[4px] border border-gold-light/65 bg-cream/75 px-5 py-6 sm:px-8">
                <p className="font-serif-thai text-xs font-medium tracking-[0.18em] text-gold-deep sm:text-[13px]">
                  {invitation.candidateSummary.label}
                </p>
                <p className="mt-2 font-serif-thai text-xl font-semibold text-ink sm:text-[1.55rem]">
                  {invitation.candidateSummary.fullName}
                </p>
                <p className="mt-1.5 text-[15px] leading-[1.75] text-brown">
                  {invitation.candidateSummary.lineage}
                </p>
                <span
                  className="gold-rule mx-auto my-3.5 block h-px w-24"
                  aria-hidden="true"
                />
                <p className="text-[14.5px] font-medium leading-[1.75] text-brown-soft">
                  {invitation.candidateSummary.ceremonyLine}
                </p>
              </div>

              <GoldDivider className="my-8 max-w-[180px]" />

              {/* รายชื่อเจ้าภาพ */}
              <p className="font-serif-thai text-sm font-medium tracking-[0.16em] text-gold-deep">
                {invitation.hostSectionLabel}
              </p>
              <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
                {invitation.hosts.map((host, index) => (
                  <div key={host.name} className="contents">
                    {index === 1 ? (
                      <div
                        className="mx-auto h-px w-16 bg-gold-light sm:h-14 sm:w-px"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="text-center">
                      <p className="font-serif-thai text-lg font-semibold text-ink sm:text-[1.2rem]">
                        {host.prefix}
                        {host.name}
                      </p>
                      <p className="mt-1 text-sm text-brown-soft">{host.role}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-9 font-serif-thai text-base font-medium text-gold-dark sm:text-[1.0625rem]">
                {invitation.closingLine}
              </p>

              <LotusCrest
                subtle
                className="mx-auto mt-6 h-8 w-14 opacity-85"
              />
            </div>
          </ThaiBorderCard>
        </motion.div>
      </div>
    </section>
  );
}
