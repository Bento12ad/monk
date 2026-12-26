"use client";

import { motion } from "framer-motion";
import { Check, Copy, Download, Landmark, QrCode } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { InvitationConfig } from "@/config/invitation";
import { copyTextSafe } from "@/lib/clipboard";
import {
  GoldDivider,
  LotusCrest,
  SectionHeader,
  THAI_EASE,
  ThaiBorderCard,
} from "./ThaiOrnaments";

export function MeritSection({ merit }: { merit: InvitationConfig["merit"] }) {
  const [copiedKey, setCopiedKey] = useState<"account" | "promptpay" | null>(
    null
  );

  async function handleCopy(value: string, key: "account" | "promptpay") {
    const cleanDigits = value.replace(/[^0-9]/g, "");
    const textToCopy = cleanDigits.length >= 6 ? cleanDigits : value;
    const ok = await copyTextSafe(textToCopy);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2600);
    }
  }

  return (
    <section
      id="merit"
      aria-labelledby="merit-heading"
      className="relative border-t border-gold-light/50 bg-ivory px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          id="merit-heading"
          sectionLabel={merit.sectionLabel}
          englishSubtitle={merit.englishSubtitle}
          heading={merit.heading}
          subheading={merit.subheading}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: THAI_EASE }}
          className="mt-10"
        >
          <ThaiBorderCard className="px-6 py-10 sm:px-12 sm:py-12">
            <div className="mx-auto max-w-xl text-center">
              {/* ช่องทางโอนเงิน / บัญชีธนาคาร */}
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-light bg-cream text-gold-deep ring-1 ring-gold/25 ring-offset-2 ring-offset-ivory">
                <Landmark className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>

              <p className="mt-4 font-serif-thai text-base font-medium text-gold-dark sm:text-lg">
                {merit.bankName}
              </p>

              {/* กรอบแสดงเลขบัญชี */}
              <div className="mt-5 rounded-[4px] border border-gold-light/70 bg-cream/72 px-5 py-6 sm:px-8">
                <p className="text-xs font-medium tracking-[0.16em] text-brown-soft">
                  {merit.accountNumberLabel}
                </p>
                <p className="mt-2 break-all font-serif-thai text-[1.5rem] font-semibold tracking-[0.06em] text-ink tabular-nums sm:text-[1.85rem]">
                  {merit.accountNumber}
                </p>
                <p className="mt-3 text-[15px] text-brown">
                  {merit.accountNameLabel}:{" "}
                  <span className="font-medium text-ink">
                    {merit.accountName}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => handleCopy(merit.accountNumber, "account")}
                  aria-live="polite"
                  className="btn-champagne mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-2.5 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
                >
                  {copiedKey === "account" ? (
                    <>
                      <Check
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                      <span>{merit.copiedButtonLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <span>{merit.copyAccountButtonLabel}</span>
                    </>
                  )}
                </button>
              </div>

              {/* หมายเลขพร้อมเพย์ (แสดงเมื่อมีข้อมูล) */}
              {merit.promptpayId ? (
                <div className="mt-4 flex flex-col items-center justify-center gap-2 rounded-[4px] border border-gold-light/55 bg-ivory-soft px-4 py-3.5 sm:flex-row sm:gap-3">
                  <span className="text-sm text-brown">
                    {merit.promptpayLabel}:{" "}
                    <strong className="font-serif-thai text-base font-semibold text-ink tabular-nums">
                      {merit.promptpayId}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(merit.promptpayId!, "promptpay")}
                    aria-live="polite"
                    className="btn-ivory-gold inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium"
                  >
                    {copiedKey === "promptpay" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        <span>{merit.copiedButtonLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>คัดลอก</span>
                      </>
                    )}
                  </button>
                </div>
              ) : null}

              {/* ภาพ QR Code พร้อมเพย์ (แสดงรูปจริงเมื่อตั้งค่า qrImagePath หรือแสดงกรอบรองรับ) */}
              <div className="mt-7">
                {merit.qrImagePath ? (
                  <div className="mx-auto max-w-[300px] rounded-[6px] border border-gold-light/85 bg-ivory p-3 shadow-[var(--shadow-soft)]">
                    <div className="relative aspect-[755/1024] w-full overflow-hidden rounded-[4px] border border-gold/25 bg-white">
                      <Image
                        src={merit.qrImagePath}
                        alt={merit.qrImageAlt}
                        fill
                        unoptimized
                        sizes="(max-width: 480px) calc(100vw - 88px), 276px"
                        className="object-contain"
                      />
                    </div>
                    <p className="mt-3 text-xs font-medium text-brown-soft">
                      {merit.qrCaption}
                    </p>
                    <a
                      href={merit.qrImagePath}
                      download="promptpay-qr-nak-khan.jpg"
                      className="btn-ivory-gold mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
                    >
                      <Download
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <span>บันทึกรูป QR Code</span>
                    </a>
                  </div>
                ) : (
                  <div className="mx-auto flex max-w-[260px] flex-col items-center justify-center rounded-[6px] border border-dashed border-gold/55 bg-cream/45 px-5 py-7 text-center">
                    <QrCode
                      className="h-10 w-10 text-gold-deep/70"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-serif-thai text-sm font-medium text-brown">
                      {merit.qrPlaceholderTitle}
                    </p>
                    <p className="mt-1 text-xs leading-[1.65] text-brown-soft">
                      {merit.qrPlaceholderHint}
                    </p>
                  </div>
                )}
              </div>

              <GoldDivider className="my-7 max-w-[180px]" />

              {merit.note ? (
                <p className="text-[14.5px] leading-[1.8] text-brown-soft">
                  {merit.note}
                </p>
              ) : null}

              <p className="mt-3 font-serif-thai text-base font-medium tracking-[0.06em] text-gold-dark">
                {merit.closingBlessing}
              </p>

              <LotusCrest subtle className="mx-auto mt-5 h-8 w-14 opacity-85" />
            </div>
          </ThaiBorderCard>
        </motion.div>
      </div>
    </section>
  );
}
