"use client";

import { motion } from "framer-motion";
import { ArrowUp, Check, Copy, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import type { InvitationConfig } from "@/config/invitation";
import { copyTextSafe } from "@/lib/clipboard";
import { GoldDivider, LotusCrest, THAI_EASE } from "./ThaiOrnaments";

export function ClosingSection({
  closing,
}: {
  closing: InvitationConfig["closing"];
}) {
  const [copiedLineId, setCopiedLineId] = useState<string | null>(null);

  async function handleCopyLineId(lineId: string) {
    const ok = await copyTextSafe(lineId);
    if (ok) {
      setCopiedLineId(lineId);
      window.setTimeout(() => setCopiedLineId(null), 2400);
    }
  }

  return (
    <footer
      id="contact"
      aria-labelledby="closing-heading"
      className="bg-thai-silk relative border-t border-gold-light/70 bg-parchment/72 px-4 pt-20 pb-12 sm:px-6 sm:pt-24 sm:pb-14"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: THAI_EASE }}
        >
          <LotusCrest className="mx-auto h-11 w-[4.8rem]" />
          <p className="mt-4 font-serif-thai text-sm font-medium tracking-[0.16em] text-gold-deep">
            {closing.sectionLabel}
          </p>
          <p className="mt-1 font-display-latin text-sm italic tracking-[0.16em] text-brown-soft sm:text-base">
            {closing.englishSubtitle}
          </p>
          <h2
            id="closing-heading"
            className="mt-3 font-serif-thai text-2xl font-semibold leading-[1.45] text-ink sm:text-3xl"
          >
            {closing.thankYouTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.95] text-brown sm:text-[17px]">
            {closing.thankYouMessage}
          </p>

          {/* คำอำนวยพรมงคลแนวพุทธศาสนา */}
          <blockquote className="mx-auto mt-9 max-w-2xl rounded-[4px] border-y border-gold/45 bg-ivory/72 px-6 py-7 backdrop-blur-[2px] sm:px-10">
            <p className="font-serif-thai text-[16.5px] font-medium leading-[1.95] text-ink sm:text-[18px]">
              {closing.auspiciousBlessing}
            </p>
            <footer className="mt-4 font-serif-thai text-sm font-medium tracking-[0.14em] text-gold-deep">
              — {closing.blessingSourceNote} —
            </footer>
          </blockquote>
        </motion.div>

        <GoldDivider className="my-10 max-w-[240px]" />

        {/* ข้อมูลติดต่อเจ้าภาพ */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: THAI_EASE }}
        >
          <h3 className="font-serif-thai text-base font-semibold tracking-[0.06em] text-gold-dark sm:text-lg">
            {closing.contactsHeading}
          </h3>

          <div
            className={
              closing.contacts.length === 1
                ? "mx-auto mt-6 grid max-w-sm grid-cols-1 gap-4"
                : "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
            }
          >
            {closing.contacts.map((contact) => {
              const isLineCopied = contact.lineId
                ? copiedLineId === contact.lineId
                : false;

              return (
                <div
                  key={contact.phoneHref}
                  className="rounded-[6px] border border-gold-light/75 bg-ivory/92 px-5 py-6 shadow-[var(--shadow-soft)]"
                >
                  <p className="font-serif-thai text-[1.08rem] font-semibold text-ink">
                    {contact.name}
                  </p>
                  <p className="mt-0.5 text-sm text-brown-soft">
                    {contact.relation}
                  </p>

                  <div className="mt-4 flex flex-col items-center gap-2.5">
                    <a
                      href={`tel:${contact.phoneHref}`}
                      className="btn-ivory-gold inline-flex min-h-[42px] w-full max-w-[220px] items-center justify-center gap-2 rounded-full px-4 py-2 text-[15px] font-medium tabular-nums"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-gold-deep"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <span>{contact.phoneDisplay}</span>
                    </a>

                    {contact.lineId ? (
                      <button
                        type="button"
                        onClick={() => handleCopyLineId(contact.lineId!)}
                        aria-live="polite"
                        title={closing.lineCopyLabel}
                        aria-label={`${closing.lineCopyLabel} ${contact.lineId}`}
                        className="inline-flex min-h-[36px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1 text-[13.5px] text-brown transition-colors hover:bg-cream hover:text-gold-dark"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5 shrink-0 text-gold-deep"
                          strokeWidth={1.65}
                          aria-hidden="true"
                        />
                        <span>LINE: {contact.lineId}</span>
                        {isLineCopied ? (
                          <span className="ml-1 inline-flex items-center gap-0.5 text-xs font-medium text-gold-dark">
                            <Check className="h-3 w-3" aria-hidden="true" />
                            {closing.lineCopiedLabel}
                          </span>
                        ) : (
                          <Copy
                            className="ml-0.5 h-3 w-3 opacity-60"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ส่วนท้ายสุดของบัตรเชิญ */}
        <div className="mt-12 flex flex-col items-center gap-3 border-t border-gold-light/55 pt-8">
          <p className="font-serif-thai text-sm tracking-[0.14em] text-gold-deep">
            {closing.monogramLabel}
          </p>
          <p className="text-sm text-brown-soft">{closing.footerNote}</p>
          <a
            href="#top"
            className="mt-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-gold-light/70 bg-ivory/80 px-4 py-1.5 text-xs font-medium text-brown transition-colors hover:border-gold hover:text-gold-dark"
          >
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            <span>กลับขึ้นด้านบน</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
