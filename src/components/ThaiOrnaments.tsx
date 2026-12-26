"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const THAI_EASE = [0.22, 1, 0.36, 1] as const;

export function LotusCrest({
  className = "h-10 w-16",
  subtle = false,
}: {
  className?: string;
  subtle?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* เส้นรัศมีและลายประคั่นข้าง */}
      <path
        d="M8 52H34M86 52H112"
        stroke="#C19A4B"
        strokeOpacity={subtle ? 0.42 : 0.62}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle
        cx="21"
        cy="52"
        r="1.6"
        fill="#C19A4B"
        fillOpacity={subtle ? 0.45 : 0.7}
      />
      <circle
        cx="99"
        cy="52"
        r="1.6"
        fill="#C19A4B"
        fillOpacity={subtle ? 0.45 : 0.7}
      />
      {/* กลีบด้านล่างสุด */}
      <path
        d="M46 49C36 51.5 26 48.5 19 42C29 40.5 39 42.5 47 46.5"
        fill="#F4ECE0"
        fillOpacity={subtle ? 0.55 : 0.9}
        stroke="#9D762C"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M74 49C84 51.5 94 48.5 101 42C91 40.5 81 42.5 73 46.5"
        fill="#F4ECE0"
        fillOpacity={subtle ? 0.55 : 0.9}
        stroke="#9D762C"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* กลีบข้าง */}
      <path
        d="M52 47C42.5 44.5 35 37 32.5 25.5C42 27.5 49 32.5 53.5 40.5"
        fill="#EFE4CE"
        fillOpacity={subtle ? 0.6 : 0.95}
        stroke="#8E6A24"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M68 47C77.5 44.5 85 37 87.5 25.5C78 27.5 71 32.5 66.5 40.5"
        fill="#EFE4CE"
        fillOpacity={subtle ? 0.6 : 0.95}
        stroke="#8E6A24"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* กลีบรองด้านใน */}
      <path
        d="M55 46C49 39 46 30 48 19C54 23 57.5 30 58 39"
        fill="#FCF9F2"
        stroke="#9D762C"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M65 46C71 39 74 30 72 19C66 23 62.5 30 62 39"
        fill="#FCF9F2"
        stroke="#9D762C"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* กลีบกลางหลวง */}
      <path
        d="M60 8C54.5 18 52.5 28.5 53.5 38.5C54.5 44 57.5 47.5 60 49.5C62.5 47.5 65.5 44 66.5 38.5C67.5 28.5 65.5 18 60 8Z"
        fill="#DFC690"
        fillOpacity="0.42"
        stroke="#805F22"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M60 15.5V43"
        stroke="#C19A4B"
        strokeOpacity="0.55"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      {/* ฐานบัว */}
      <path
        d="M42 56.5C49 54 71 54 78 56.5"
        stroke="#8E6A24"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <circle cx="60" cy="52.5" r="2" fill="#8E6A24" />
    </svg>
  );
}

export function CornerKanok({
  position,
  placementClassName,
  className = "h-12 w-12 sm:h-16 sm:w-16",
}: {
  position: "tl" | "tr" | "bl" | "br";
  placementClassName?: string;
  className?: string;
}) {
  const transforms: Record<typeof position, string> = {
    tl: "",
    tr: "scaleX(-1)",
    bl: "scaleY(-1)",
    br: "scale(-1, -1)",
  };
  const defaultPlacements: Record<typeof position, string> = {
    tl: "top-2.5 left-2.5",
    tr: "top-2.5 right-2.5",
    bl: "bottom-2.5 left-2.5",
    br: "bottom-2.5 right-2.5",
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute ${placementClassName ?? defaultPlacements[position]} ${className}`}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      {/* กรอบมุมลายกนกแบบเรียบหรู */}
      <path
        d="M3 58V12C3 7.03 7.03 3 12 3H58"
        stroke="#B89347"
        strokeOpacity="0.72"
        strokeWidth="1.1"
      />
      <path
        d="M8.5 46V16C8.5 11.86 11.86 8.5 16 8.5H46"
        stroke="#C19A4B"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      {/* ลายกนกอ่อนช้อย */}
      <path
        d="M8.5 29C14.5 27 18.5 22 19 15.5C22.5 17 24.5 19.5 25.5 23C27 18 29.5 14 34 11.5C25 11.5 16 14 8.5 29Z"
        fill="#E9D8B2"
        fillOpacity="0.45"
        stroke="#9D762C"
        strokeOpacity="0.72"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M12 12C15 12 17 14 17 17C14 17 12 15 12 12Z"
        fill="#C19A4B"
        fillOpacity="0.72"
      />
    </svg>
  );
}

export function GoldDivider({
  className = "my-8 max-w-xs",
}: {
  className?: string;
}) {
  return (
    <div
      className={`mx-auto flex items-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="gold-rule h-px flex-1" />
      <svg
        viewBox="0 0 28 16"
        className="h-3.5 w-6 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 1.5L19 8L14 14.5L9 8L14 1.5Z"
          fill="#E5CFA0"
          fillOpacity="0.6"
          stroke="#9D762C"
          strokeWidth="1"
        />
        <circle cx="14" cy="8" r="1.5" fill="#805F22" />
        <path
          d="M2 8C4.5 5.5 6.8 6 8.5 8C6.8 10 4.5 10.5 2 8Z"
          stroke="#B89347"
          strokeWidth="0.9"
        />
        <path
          d="M26 8C23.5 5.5 21.2 6 19.5 8C21.2 10 23.5 10.5 26 8Z"
          stroke="#B89347"
          strokeWidth="0.9"
        />
      </svg>
      <span className="gold-rule h-px flex-1" />
    </div>
  );
}

export function SectionHeader({
  id,
  sectionLabel,
  englishSubtitle,
  heading,
  subheading,
}: {
  id?: string;
  sectionLabel: string;
  englishSubtitle: string;
  heading: string;
  subheading?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, ease: THAI_EASE }}
      className="mx-auto max-w-2xl text-center"
    >
      <div className="mb-2 flex items-center justify-center gap-3">
        <span className="gold-rule h-px w-10 sm:w-14" aria-hidden="true" />
        <span className="font-serif-thai text-sm font-medium tracking-[0.14em] text-gold-deep">
          {sectionLabel}
        </span>
        <span className="gold-rule h-px w-10 sm:w-14" aria-hidden="true" />
      </div>
      <p className="font-display-latin text-sm italic tracking-[0.16em] text-brown-soft sm:text-base">
        {englishSubtitle}
      </p>
      <h2
        id={id}
        className="mt-3 font-serif-thai text-2xl font-semibold leading-[1.45] tracking-[0.02em] text-ink sm:text-3xl md:text-[2.15rem]"
      >
        {heading}
      </h2>
      {subheading ? (
        <p className="mx-auto mt-3.5 max-w-xl text-base leading-[1.85] text-brown">
          {subheading}
        </p>
      ) : null}
      <GoldDivider className="mt-6 max-w-[220px]" />
    </motion.div>
  );
}

export function ThaiBorderCard({
  children,
  className = "",
  withCorners = true,
}: {
  children: ReactNode;
  className?: string;
  withCorners?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[4px] border border-gold-light/70 bg-ivory/95 shadow-[var(--shadow-card)] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-[6px] rounded-[2px] border border-gold/28"
        aria-hidden="true"
      />
      {withCorners ? (
        <>
          <CornerKanok position="tl" className="h-9 w-9 sm:h-11 sm:w-11" />
          <CornerKanok position="tr" className="h-9 w-9 sm:h-11 sm:w-11" />
          <CornerKanok position="bl" className="h-9 w-9 sm:h-11 sm:w-11" />
          <CornerKanok position="br" className="h-9 w-9 sm:h-11 sm:w-11" />
        </>
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
