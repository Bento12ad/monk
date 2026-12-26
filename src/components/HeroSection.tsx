"use client";

import { motion } from "framer-motion";
import { Calendar, ChevronDown, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import type { InvitationConfig } from "@/config/invitation";
import { CornerKanok, GoldDivider, LotusCrest, THAI_EASE } from "./ThaiOrnaments";

export function HeroSection({ hero }: { hero: InvitationConfig["hero"] }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-thai-silk relative flex min-h-[100svh] w-full items-center justify-center overflow-x-clip px-3 py-4 sm:px-6 sm:py-8 lg:py-10"
    >
      {/* บรรยากาศแสงอุ่นรอบกรอบการ์ดบนหน้าจอใหญ่ */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(252,249,242,0.25)_0%,rgba(232,220,198,0.42)_100%)]"
        aria-hidden="true"
      />

      {/* การ์ดเชิญหลักทรงตั้งแบบบัตรเชิญพิมพ์ทองหรู */}
      <div className="relative flex min-h-[calc(100svh-2rem)] w-full max-w-[760px] flex-col items-center justify-center overflow-hidden rounded-[6px] border border-gold-light/85 bg-ivory shadow-[var(--shadow-card)] sm:min-h-[680px]">
        {/* ภาพพื้นหลังผ้าไหมและดอกบัวหลวงสีขาว */}
        <Image
          src={hero.backgroundImage}
          alt={hero.backgroundAlt}
          fill
          priority
          quality={85}
          sizes="(max-width: 768px) 100vw, 760px"
          className="object-cover object-center"
        />
        {/* ม่านไล่เฉดสีงาช้างกลางภาพ เพื่อให้ตัวอักษรคมชัดอ่านง่ายบนมือถือทุกขนาด */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_74%_64%_at_50%_50%,rgba(252,249,242,0.88)_0%,rgba(252,249,242,0.68)_58%,rgba(252,249,242,0.14)_100%)]"
          aria-hidden="true"
        />

        {/* กรอบทองคู่และลายกนกมุมกรอบ */}
        <div
          className="pointer-events-none absolute inset-2.5 rounded-[3px] border border-gold/45 sm:inset-4"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-[15px] rounded-[2px] border border-gold/25 sm:inset-[22px]"
          aria-hidden="true"
        />
        <CornerKanok
          position="tl"
          placementClassName="top-3 left-3 sm:top-5 sm:left-5"
          className="h-10 w-10 sm:h-12 sm:w-12"
        />
        <CornerKanok
          position="tr"
          placementClassName="top-3 right-3 sm:top-5 sm:right-5"
          className="h-10 w-10 sm:h-12 sm:w-12"
        />
        <CornerKanok
          position="bl"
          placementClassName="bottom-3 left-3 sm:bottom-5 sm:left-5"
          className="h-10 w-10 sm:h-12 sm:w-12"
        />
        <CornerKanok
          position="br"
          placementClassName="right-3 bottom-3 sm:right-5 sm:bottom-5"
          className="h-10 w-10 sm:h-12 sm:w-12"
        />

        {/* เนื้อหาหลักกึ่งกลางบัตรเชิญ */}
        <div className="relative z-10 flex w-full flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: THAI_EASE }}
          >
            <LotusCrest className="mx-auto h-11 w-[4.8rem] sm:h-12 sm:w-[5.2rem]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: THAI_EASE }}
            className="mt-4 font-serif-thai text-sm font-medium tracking-[0.2em] text-gold-deep sm:text-[15px]"
          >
            {hero.auspiciousLabel}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: THAI_EASE }}
            className="mt-1 font-display-latin text-sm italic tracking-[0.18em] text-brown-soft sm:text-base"
          >
            {hero.englishKicker}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.24, ease: THAI_EASE }}
            className="gold-rule my-5 h-px w-36 origin-center sm:w-48"
            aria-hidden="true"
          />

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.3, ease: THAI_EASE }}
            className="font-serif-thai text-[1.9rem] font-semibold leading-[1.45] tracking-[0.015em] text-ink sm:text-[2.6rem] md:text-[2.85rem]"
          >
            {hero.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.44, ease: THAI_EASE }}
            className="mt-6"
          >
            <p className="text-sm font-medium tracking-[0.1em] text-brown-soft sm:text-base">
              {hero.candidateRoleLabel}
            </p>
            <p className="mt-2 font-serif-thai text-[1.6rem] font-semibold leading-[1.4] tracking-[0.02em] text-gold-dark sm:text-[2.15rem]">
              {hero.candidateName}
            </p>
            {hero.candidateNickname ? (
              <p className="mt-1 font-serif-thai text-base text-brown">
                ({hero.candidateNickname})
              </p>
            ) : null}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.56, ease: THAI_EASE }}
            className="w-full"
          >
            <GoldDivider className="my-6 max-w-[230px]" />
          </motion.div>

          {/* วันที่ เวลา และสถานที่ */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.62, ease: THAI_EASE }}
            className="flex w-full max-w-md flex-col items-center gap-2.5 rounded-[4px] border border-gold-light/65 bg-ivory/78 px-5 py-4 backdrop-blur-[2px]"
          >
            <p className="flex items-center justify-center gap-2 font-serif-thai text-[1.0625rem] font-semibold text-ink sm:text-lg">
              <Calendar
                className="h-4 w-4 shrink-0 text-gold-deep"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{hero.dateLabel}</span>
            </p>
            <p className="flex items-center justify-center gap-2 text-base font-medium text-brown tabular-nums">
              <Clock
                className="h-4 w-4 shrink-0 text-gold-deep"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{hero.timeLabel}</span>
            </p>
            <p className="flex items-center justify-center gap-2 text-[15px] text-brown-soft">
              <MapPin
                className="h-4 w-4 shrink-0 text-gold-deep"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{hero.venueShort}</span>
            </p>
          </motion.div>

          {/* ปุ่มเปิดอ่านคำเชิญ */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.76, ease: THAI_EASE }}
            className="mt-8 flex flex-col items-center gap-3.5"
          >
            <a
              href="#invitation"
              className="btn-champagne inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-8 py-3 font-serif-thai text-base font-medium tracking-[0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-deep"
            >
              <span>{hero.primaryCtaLabel}</span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 3, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex"
              >
                <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
              </motion.span>
            </a>
            <a
              href="#schedule"
              className="inline-flex min-h-[36px] items-center border-b border-gold/45 pb-0.5 text-sm font-medium text-gold-dark transition-colors hover:border-gold-deep hover:text-ink"
            >
              {hero.secondaryCtaLabel}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
