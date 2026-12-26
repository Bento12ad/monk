"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { NavItem } from "@/config/invitation";
import { THAI_EASE } from "./ThaiOrnaments";

const SHOW_NAV_THRESHOLD_PX = 260;

function subscribeScrollVisibility(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

const getScrollVisibilitySnapshot = () => window.scrollY > SHOW_NAV_THRESHOLD_PX;
const getScrollVisibilityServerSnapshot = () => false;

export function FloatingNav({ items }: { items: NavItem[] }) {
  const visible = useSyncExternalStore(
    subscribeScrollVisibility,
    getScrollVisibilitySnapshot,
    getScrollVisibilityServerSnapshot
  );
  const [activeHref, setActiveHref] = useState<string>(items[0]?.href ?? "");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = items
      .map((item) => item.href.replace(/^#/, ""))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]?.target.id) {
          setActiveHref(`#${visibleEntries[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <motion.header
      initial={false}
      animate={{
        y: visible ? 0 : -72,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.35, ease: THAI_EASE }}
      aria-label="แถบนำทางด่วน"
      className={`fixed inset-x-0 top-0 z-40 border-b border-gold-light/65 bg-ivory/92 backdrop-blur-md ${
        visible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <nav
        aria-label="เมนูส่วนต่าง ๆ ของบัตรเชิญ"
        className="mx-auto flex h-13 max-w-4xl items-center justify-center gap-0.5 px-1.5 sm:gap-3 sm:px-6"
      >
        {items.map((item) => {
          const isActive = activeHref === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`relative flex min-h-[40px] items-center whitespace-nowrap rounded-full px-2 text-[12.5px] font-medium transition-colors sm:px-4 sm:text-sm ${
                isActive
                  ? "text-gold-dark"
                  : "text-brown hover:text-gold-dark"
              }`}
            >
              {item.label}
              {isActive ? (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.3, ease: THAI_EASE }}
                  className="absolute inset-x-3 bottom-1 h-[1.5px] rounded-full bg-gold"
                />
              ) : null}
            </a>
          );
        })}
      </nav>
      {/* เส้นบอกความคืบหน้าการอ่านสีทองแชมเปญ */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="h-[1.5px] w-full bg-gradient-to-r from-gold-light via-gold to-gold-deep"
        aria-hidden="true"
      />
    </motion.header>
  );
}
