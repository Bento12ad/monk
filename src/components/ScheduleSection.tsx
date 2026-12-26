"use client";

import { motion } from "framer-motion";
import { CalendarPlus } from "lucide-react";
import type { InvitationConfig } from "@/config/invitation";
import { downloadCalendarEvent } from "@/lib/calendar";
import { SectionHeader, THAI_EASE } from "./ThaiOrnaments";

function TimelineLotusNode() {
  return (
    <span
      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory shadow-[0_0_0_5px_rgba(244,236,224,0.95)]"
      aria-hidden="true"
    >
      <span className="h-3 w-3 rotate-45 rounded-[1px] border border-gold-deep bg-gold-light/70" />
      <span className="absolute h-1.5 w-1.5 rounded-full bg-gold-deep" />
    </span>
  );
}

export function ScheduleSection({
  section,
  items,
  calendarEvent,
}: {
  section: InvitationConfig["scheduleSection"];
  items: InvitationConfig["schedule"];
  calendarEvent: InvitationConfig["calendarEvent"];
}) {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="bg-thai-lattice relative border-y border-gold-light/50 bg-cream/68 px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          id="schedule-heading"
          sectionLabel={section.sectionLabel}
          englishSubtitle={section.englishSubtitle}
          heading={section.heading}
        />

        {/* การ์ดลำดับพิธีการในรูปแบบ Vertical Timeline */}
        <div className="relative mt-12 rounded-[6px] border border-gold-light/75 bg-ivory/95 px-5 py-10 shadow-[var(--shadow-card)] sm:px-10 sm:py-14">
          <div
            className="pointer-events-none absolute inset-[6px] rounded-[3px] border border-gold/22"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            {/* เส้นแกนตั้งสีทองแชมเปญ */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1.05, ease: THAI_EASE }}
              style={{ transformOrigin: "top center" }}
              className="pointer-events-none absolute top-5 bottom-5 left-[18px] w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-gold-light via-gold to-gold-light md:left-[160px]"
              aria-hidden="true"
            />

            <ol className="space-y-10 sm:space-y-12" aria-label="กำหนดการพิธีอุปสมบท">
              {items.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.72,
                    delay: index * 0.14,
                    ease: THAI_EASE,
                  }}
                  className="relative grid grid-cols-[36px_1fr] items-start gap-x-5 md:grid-cols-[122px_36px_1fr] md:gap-x-5"
                >
                  {/* เวลา (หน้าจอใหญ่แสดงด้านซ้าย) */}
                  <div className="hidden pt-1 text-right md:block">
                    <time className="inline-block whitespace-nowrap font-serif-thai text-xl font-semibold text-gold-dark tabular-nums">
                      {item.time}
                    </time>
                  </div>

                  {/* จุดสัญลักษณ์ทองกลางเส้น Timeline */}
                  <div className="flex justify-center pt-0.5">
                    <TimelineLotusNode />
                  </div>

                  {/* เนื้อหาแต่ละพิธี */}
                  <div className="pb-1 md:pl-2">
                    <time className="mb-1.5 inline-flex items-center rounded-full border border-gold-light/70 bg-cream px-3 py-0.5 font-serif-thai text-[15px] font-semibold text-gold-dark tabular-nums md:hidden">
                      {item.time}
                    </time>
                    <h3 className="font-serif-thai text-[1.3rem] font-semibold leading-[1.45] text-ink sm:text-[1.45rem]">
                      {item.title}
                    </h3>
                    {item.description ? (
                      <p className="mt-2 text-[15.5px] leading-[1.85] text-brown sm:text-base">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        {/* คำแนะนำเวลาเดินทางและปุ่มบันทึกลงปฏิทิน */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, delay: 0.1, ease: THAI_EASE }}
          className="mt-8 text-center"
        >
          <p className="mx-auto max-w-xl text-[15px] leading-[1.8] text-brown-soft">
            {section.note}
          </p>
          <button
            type="button"
            onClick={() => downloadCalendarEvent(calendarEvent)}
            className="btn-ivory-gold mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
          >
            <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />
            <span>{section.calendarButtonLabel}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
