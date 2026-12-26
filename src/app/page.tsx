import { MotionProvider } from "@/components/MotionProvider";
import { AdditionalInfoSection } from "@/components/AdditionalInfoSection";
import { ClosingSection } from "@/components/ClosingSection";
import { FloatingNav } from "@/components/FloatingNav";
import { HeroSection } from "@/components/HeroSection";
import { InvitationSection } from "@/components/InvitationSection";
import { MeritSection } from "@/components/MeritSection";
import { ScheduleSection } from "@/components/ScheduleSection";
import { VenueSection } from "@/components/VenueSection";
import { invitationConfig } from "@/config/invitation";

export default function HomePage() {
  return (
    <MotionProvider>
      <a
        href="#invitation"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gold-dark focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
      >
        ข้ามไปยังคำเชิญ
      </a>

      <FloatingNav items={invitationConfig.navigation} />

      <main>
        <HeroSection hero={invitationConfig.hero} />
        <InvitationSection invitation={invitationConfig.invitation} />
        <ScheduleSection
          section={invitationConfig.scheduleSection}
          items={invitationConfig.schedule}
          calendarEvent={invitationConfig.calendarEvent}
        />
        <VenueSection venue={invitationConfig.venue} />
        <AdditionalInfoSection
          section={invitationConfig.additionalInfoSection}
          items={invitationConfig.additionalInfo}
        />
        <MeritSection merit={invitationConfig.merit} />
      </main>

      <ClosingSection closing={invitationConfig.closing} />
    </MotionProvider>
  );
}
