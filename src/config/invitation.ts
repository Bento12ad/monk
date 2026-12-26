/**
 * ข้อมูลหลักของบัตรเชิญงานอุปสมบท (Centralized Invitation Configuration)
 * ---------------------------------------------------------------------
 * เจ้าภาพสามารถแก้ไขชื่อนาค ชื่อเจ้าภาพ วันที่ เวลา กำหนดการ สถานที่
 * รายละเอียดเพิ่มเติม และเบอร์ติดต่อได้ทั้งหมดจากไฟล์นี้เพียงไฟล์เดียว
 *
 * หมายเหตุ: ข้อมูลปัจจุบันเป็นข้อมูลตัวอย่าง (Placeholder)
 */

export type InfoIconKey = "dress" | "parking" | "notes";

export interface ScheduleItem {
  /** หมายเลขลำดับหรือรหัสอ้างอิงภายใน */
  id: string;
  /** เวลาประกอบพิธี เช่น "07:00 น." */
  time: string;
  /** ชื่อพิธี */
  title: string;
  /** คำอธิบายสั้น (ไม่บังคับ) */
  description?: string;
}

export interface DressColorSwatch {
  name: string;
  hex: string;
}

export interface AdditionalInfoItem {
  id: string;
  icon: InfoIconKey;
  title: string;
  subtitle: string;
  details: string[];
  swatches?: DressColorSwatch[];
}

export interface HostContact {
  name: string;
  relation: string;
  /** แสดงผล เช่น 081-234-5678 */
  phoneDisplay: string;
  /** สำหรับลิงก์ tel: เช่น +66812345678 */
  phoneHref: string;
  /** LINE ID (ไม่บังคับ) */
  lineId?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface InvitationConfig {
  /** URL หลักของเว็บไซต์สำหรับ Open Graph บน LINE (ตั้งค่าผ่าน NEXT_PUBLIC_SITE_URL เมื่อ deploy) */
  siteUrl: string;
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogSiteName: string;
    ogImagePath: string;
    ogImageAlt: string;
  };
  navigation: NavItem[];
  hero: {
    auspiciousLabel: string;
    englishKicker: string;
    title: string;
    candidateRoleLabel: string;
    /** ชื่อ-นามสกุลจริงของนาค */
    candidateName: string;
    /** ชื่อเล่น (เว้นว่างได้ถ้าไม่ต้องการแสดง) */
    candidateNickname?: string;
    /** วันที่ประกอบพิธี */
    dateLabel: string;
    /** เวลาเริ่มต้น */
    timeLabel: string;
    /** ชื่อวัดแบบสั้นที่แสดงในหน้าแรก */
    venueShort: string;
    /** ปุ่มเลื่อนลงไปยังคำเชิญ */
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    backgroundImage: string;
    backgroundAlt: string;
  };
  invitation: {
    sectionLabel: string;
    englishSubtitle: string;
    heading: string;
    salutation: string;
    /** ย่อหน้าข้อความเชิญอย่างเป็นทางการ */
    paragraphs: string[];
    /** ส่วนสรุปรายชื่อเจ้าภาพ */
    hostSectionLabel: string;
    hosts: {
      prefix: string;
      name: string;
      role: string;
    }[];
    /** สรุปชื่อนาคและบุตรของ */
    candidateSummary: {
      label: string;
      fullName: string;
      lineage: string;
      ceremonyLine: string;
    };
    closingLine: string;
  };
  calendarEvent: {
    title: string;
    description: string;
    location: string;
    /** รูปแบบ ISO 8601 พร้อม Timezone ประเทศไทย (+07:00) */
    startIso: string;
    endIso: string;
    fileName: string;
  };
  scheduleSection: {
    sectionLabel: string;
    englishSubtitle: string;
    heading: string;
    note: string;
    calendarButtonLabel: string;
  };
  /** กำหนดการพิธีอุปสมบท เรียงตามลำดับเวลา */
  schedule: ScheduleItem[];
  venue: {
    sectionLabel: string;
    englishSubtitle: string;
    heading: string;
    templeName: string;
    hallName: string;
    addressLines: string[];
    fullAddressSingleLine: string;
    /** ลิงก์ฝัง Google Maps (iframe embed) */
    googleMapsEmbedUrl: string;
    /** ลิงก์เปิดนำทางในแอป Google Maps */
    googleMapsDirectionsUrl: string;
    directionsButtonLabel: string;
    copyAddressButtonLabel: string;
    copiedAddressLabel: string;
    imagePath: string;
    imageAlt: string;
    landmarkHint?: string;
  };
  additionalInfoSection: {
    sectionLabel: string;
    englishSubtitle: string;
    heading: string;
    subheading: string;
  };
  additionalInfo: AdditionalInfoItem[];
  merit: {
    sectionLabel: string;
    englishSubtitle: string;
    heading: string;
    subheading: string;
    bankName: string;
    accountNumberLabel: string;
    accountNumber: string;
    accountNameLabel: string;
    accountName: string;
    copyAccountButtonLabel: string;
    copiedButtonLabel: string;
    /** หมายเลขพร้อมเพย์ (เว้นว่างได้ถ้าไม่ต้องการแสดง) */
    promptpayLabel?: string;
    promptpayId?: string;
    /** พาธรูป QR Code เช่น "/images/promptpay-qr.png" (เว้นว่างไว้หากยังไม่แนบภาพ) */
    qrImagePath?: string;
    qrImageAlt: string;
    qrCaption: string;
    qrPlaceholderTitle: string;
    qrPlaceholderHint: string;
    note?: string;
    closingBlessing: string;
  };
  closing: {
    sectionLabel: string;
    englishSubtitle: string;
    thankYouTitle: string;
    thankYouMessage: string;
    /** คำอวยพรอันเป็นมงคลแนวพุทธศาสนา */
    auspiciousBlessing: string;
    blessingSourceNote: string;
    contactsHeading: string;
    contacts: HostContact[];
    lineCopyLabel: string;
    lineCopiedLabel: string;
    monogramLabel: string;
    footerNote: string;
  };
}

const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const invitationConfig: InvitationConfig = {
  siteUrl: resolvedSiteUrl,

  meta: {
    title: "ขอเรียนเชิญร่วมงานอุปสมบท นายจักรพันธ์ เพลินทรัพย์ (นาคขัน)",
    description:
      "บัตรเชิญร่วมงานอุปสมบท นายจักรพันธ์ เพลินทรัพย์ (นาคขัน) วันพฤหัสบดีที่ 7 มกราคม พ.ศ. 2570 ณ พระอุโบสถ วัดเชิงคีรี",
    keywords: [
      "งานอุปสมบท",
      "บัตรเชิญงานบวช",
      "พิธีอุปสมบท",
      "กำหนดการงานอุปสมบท",
      "วัดเชิงคีรี",
      "Thai Buddhist Ordination",
    ],
    ogSiteName: "มงคลพิธีอุปสมบท",
    ogImagePath: "/images/og-invitation.jpg",
    ogImageAlt: "บัตรเชิญร่วมงานอุปสมบท ลายดอกบัวและกรอบทองแชมเปญ",
  },

  navigation: [
    { label: "คำเชิญ", href: "#invitation" },
    { label: "กำหนดการ", href: "#schedule" },
    { label: "สถานที่", href: "#venue" },
    { label: "ข้อมูล", href: "#info" },
    { label: "ร่วมทำบุญ", href: "#merit" },
  ],

  hero: {
    auspiciousLabel: "มงคลพิธีอุปสมบท",
    englishKicker: "Ordination Ceremony Invitation",
    title: "ขอเรียนเชิญร่วมงานอุปสมบท",
    candidateRoleLabel: "ของ",
    candidateName: "นายจักรพันธ์ เพลินทรัพย์",
    candidateNickname: "นาคขัน",
    dateLabel: "วันพฤหัสบดีที่ 7 มกราคม พ.ศ. 2570",
    timeLabel: "เวลา ๐๖.๐๐ น. เป็นต้นไป",
    venueShort: "ณ พระอุโบสถ วัดเชิงคีรี",
    primaryCtaLabel: "เปิดอ่านคำเชิญ",
    secondaryCtaLabel: "ดูกำหนดการและแผนที่",
    backgroundImage: "/images/hero-bg.jpg",
    backgroundAlt: "พื้นหลังผ้าไหมสีงาช้างประดับดอกบัวหลวงสีขาวและลายทองอ่อน",
  },

  invitation: {
    sectionLabel: "คำเรียนเชิญ",
    englishSubtitle: "With Respectful Gratitude",
    heading: "ด้วยความยินดีและเคารพอย่างสูง",
    salutation: "กราบเรียน / เรียน ท่านที่เคารพนับถือ ญาติสนิท และมิตรสหายทุกท่าน",
    paragraphs: [
      "เนื่องด้วย นายจักรพันธ์ เพลินทรัพย์ บุตรของ นายสกุลยงศ์ แสนกันดี และ นางสาวณัฐชยา เพลินทรัพย์ มีความตั้งใจอันแน่วแน่ที่จะบรรพชาอุปสมบทเพื่อศึกษาพระธรรมวินัย และทดแทนพระคุณบิดามารดา ตลอดจนผู้มีพระคุณทุกท่าน",
      "ทางครอบครัวจึงใคร่ขอเรียนเชิญท่านและครอบครัว ให้เกียรติมาร่วมอนุโมทนาบุญในพิธีอุปสมบท ตามวัน เวลา และสถานที่ดังระบุไว้ เพื่อความเป็นสิริมงคลแก่ผู้เข้าพิธีและครอบครัวสืบไป",
    ],
    hostSectionLabel: "เจ้าภาพผู้จัดงาน",
    hosts: [
      {
        prefix: "นาย",
        name: "สกุลยงศ์ แสนกันดี",
        role: "บิดา",
      },
      {
        prefix: "นางสาว",
        name: "ณัฐชยา เพลินทรัพย์",
        role: "มารดา",
      },
    ],
    candidateSummary: {
      label: "ผู้อุปสมบท (นาค)",
      fullName: "นายจักรพันธ์ เพลินทรัพย์ (นาคขัน)",
      lineage: "บุตรของ นายสกุลยงศ์ แสนกันดี และ นางสาวณัฐชยา เพลินทรัพย์",
      ceremonyLine: "วันพฤหัสบดีที่ 7 มกราคม พ.ศ. 2570 ณ วัดเชิงคีรี",
    },
    closingLine: "จึงขอเรียนเชิญมาด้วยความเคารพนับถือ",
  },

  calendarEvent: {
    title: "งานอุปสมบท นายจักรพันธ์ เพลินทรัพย์ (นาคขัน)",
    description:
      "ขอเรียนเชิญร่วมงานอุปสมบท ณ วัดเชิงคีรี\n๖ มกราคม ๒๕๗๐\n๑๖.๐๐ น. พิธีปลงผมนาค (ที่บ้าน)\n\n๗ มกราคม ๒๕๗๐\n๐๘.๐๐ น. แห่ขบวนนาค (ที่บ้าน)\n๐๙.๓๐ น. เข้าสู่พิธีอุปสมบท ณ วัดเชิงคีรี\n๑๑.๐๐ น. ถวายภัตตาหารเพลแก่พระสงฆ์ เป็นอันเสร็จพิธี\n๑๑.๓๐ น. ขอเชิญแขกผู้มีเกียรติร่วมรับประทานอาหารโต๊ะจีน (ที่วัด)",
    location: "วัดเชิงคีรี หมู่ที่ 3 ตำบลศรีสัชนาลัย อำเภอศรีสัชนาลัย จังหวัดสุโขทัย 64190",
    startIso: "2027-01-06T16:00:00+07:00",
    endIso: "2027-01-07T13:30:00+07:00",
    fileName: "ordination-ceremony-2027-01-07.ics",
  },

  scheduleSection: {
    sectionLabel: "กำหนดการ",
    englishSubtitle: "Ceremony Schedule",
    heading: "ลำดับพิธีการอุปสมบท",
    note: "ขอเรียนเชิญแขกผู้มีเกียรติเดินทางถึงบริเวณงานก่อนเวลาพิธีประมาณ 15–20 นาที เพื่อความสะดวกและร่วมพิธีอย่างพร้อมเพรียง",
    calendarButtonLabel: "บันทึกกำหนดการลงปฏิทิน (.ics)",
  },

  schedule: [
    {
      id: "hair-shaving",
      time: "๑๖.๐๐ น.",
      title: "พิธีปลงผมนาค",
      description: "วันพุธที่ 6 มกราคม พ.ศ. 2570 (ที่บ้าน)",
    },
    {
      id: "procession",
      time: "๐๘.๐๐ น.",
      title: "แห่ขบวนนาค (ที่บ้าน)",
    },
    {
      id: "ordination",
      time: "๐๙.๓๐ น.",
      title: "เข้าสู่พิธีอุปสมบท",
      description: "ณ วัดเชิงคีรี",
    },
    {
      id: "alms-offering",
      time: "๑๑.๐๐ น.",
      title: "ถวายภัตตาหารเพลแก่พระสงฆ์",
      description: "เป็นอันเสร็จพิธี",
    },
    {
      id: "banquet",
      time: "๑๑.๓๐ น.",
      title: "รับประทานอาหารโต๊ะจีน (ที่วัด)",
      description: "ขอเชิญแขกผู้มีเกียรติร่วมรับประทานอาหารโต๊ะจีน",
    },
  ],

  venue: {
    sectionLabel: "สถานที่จัดงาน",
    englishSubtitle: "Venue & Location",
    heading: "แผนที่และการเดินทาง",
    templeName: "วัดเชิงคีรี",
    hallName: "ณ พระอุโบสถ",
    // ค่าเริ่มต้นอ้างอิงวัดเชิงคีรี อ.ศรีสัชนาลัย จ.สุโขทัย — หากเป็นวัดเชิงคีรีสาขา/จังหวัดอื่น สามารถแก้ไขที่นี่ได้ทันที
    addressLines: [
      "หมู่ที่ 3 ตำบลศรีสัชนาลัย",
      "อำเภอศรีสัชนาลัย จังหวัดสุโขทัย 64190",
    ],
    fullAddressSingleLine:
      "วัดเชิงคีรี หมู่ที่ 3 ตำบลศรีสัชนาลัย อำเภอศรีสัชนาลัย จังหวัดสุโขทัย 64190",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=17.40270,99.79839&hl=th&z=16&output=embed",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=17.40270,99.79839",
    directionsButtonLabel: "เปิดนำทางด้วย Google Maps",
    copyAddressButtonLabel: "คัดลอกที่อยู่",
    copiedAddressLabel: "คัดลอกที่อยู่แล้ว",
    imagePath: "/images/wat-choeng-khiri-v2.webp",
    imageAlt: "ภาพพระอุโบสถวัดเชิงคีรี มุมสูงเห็นหน้าบันลายทองและช่อฟ้าท่ามกลางท้องฟ้าแจ่มใส",
  },

  additionalInfoSection: {
    sectionLabel: "ข้อมูลเพิ่มเติม",
    englishSubtitle: "Guest Information",
    heading: "รายละเอียดสำหรับแขกผู้มีเกียรติ",
    subheading: "เพื่อความสะดวกสบายและความเรียบร้อยในการร่วมงานบุญอันเป็นมงคล",
  },

  additionalInfo: [
    {
      id: "dress-code",
      icon: "dress",
      title: "การแต่งกาย",
      subtitle: "Dress Code",
      details: [
        "ขอความร่วมมือแต่งกายสุภาพ โทนสีขาว ครีม เบจ หรือทองอ่อน",
        "โปรดสวมเสื้อผ้าที่ปิดไหล่และมีความยาวคลุมเข่า เพื่อความเหมาะสมเมื่อเข้าสู่เขตพระอุโบสถ",
      ],
      swatches: [
        { name: "ขาวงาช้าง", hex: "#FCF9F2" },
        { name: "ครีมอุ่น", hex: "#EFE4CE" },
        { name: "เบจสุภาพ", hex: "#DFCEB4" },
        { name: "ทองแชมเปญ", hex: "#C5A059" },
      ],
    },
    {
      id: "parking",
      icon: "parking",
      title: "ที่จอดรถ",
      subtitle: "Parking Information",
      details: [
        "มีพื้นที่จอดรถรองรับภายในบริเวณวัด ทั้งด้านหน้าและด้านข้างพระอุโบสถ",
        "แนะนำให้เดินทางถึงก่อนเวลาประมาณ 20 นาที เพื่อความสะดวกในการจอดรถและเดินเข้าสู่พื้นที่ประกอบพิธี",
      ],
    },
    {
      id: "notes",
      icon: "notes",
      title: "คำแนะนำเพิ่มเติมสำหรับแขกผู้มีเกียรติ",
      subtitle: "Additional Guidance",
      details: [
        "กรุณาปิดเสียงหรือตั้งระบบสั่นโทรศัพท์มือถือขณะอยู่ภายในพระอุโบสถ",
        "โปรดถอดรองเท้าและจัดวางในบริเวณที่ทางวัดจัดเตรียมไว้ก่อนขึ้นพระอุโบสถ",
        "สามารถถ่ายภาพบรรยากาศด้วยความสงบเรียบร้อย โดยหลีกเลี่ยงการใช้แฟลชระหว่างพิธี",
      ],
    },
  ],

  merit: {
    sectionLabel: "ร่วมอนุโมทนาบุญ",
    englishSubtitle: "Merit & Blessing",
    heading: "ร่วมทำบุญงานอุปสมบท",
    subheading:
      "สำหรับท่านที่อยู่ไกลหรือไม่สะดวกเดินทางมาร่วมงาน สามารถร่วมอนุโมทนาบุญตามกำลังศรัทธาได้ผ่านช่องทางด้านล่าง ทั้งนี้ขึ้นอยู่กับความสะดวกและความศรัทธาของทุกท่าน",
    bankName: "ธนาคารกสิกรไทย",
    accountNumberLabel: "เลขที่บัญชี",
    accountNumber: "185-3-25919-1",
    accountNameLabel: "ชื่อบัญชี",
    accountName: "จักรพันธ์ เพลินทรัพย์",
    copyAccountButtonLabel: "คัดลอกเลขบัญชี",
    copiedButtonLabel: "คัดลอกแล้ว",
    promptpayLabel: "พร้อมเพย์",
    promptpayId: undefined,
    qrImagePath: "/images/promptpay-qr.jpg",
    qrImageAlt: "QR Code พร้อมเพย์ ธนาคารกสิกรไทย บัญชี จักรพันธ์ เพลินทรัพย์",
    qrCaption: "สแกนหรือบันทึกรูป QR Code เพื่อร่วมอนุโมทนาบุญ",
    qrPlaceholderTitle: "พื้นที่สำหรับภาพ QR Code พร้อมเพย์",
    qrPlaceholderHint: "สามารถส่งภาพ QR Code มาเพื่อใส่ในกรอบนี้ได้ครับ",
    note: "หากต้องการแจ้งสลิปเพื่อร่วมอนุโมทนาบุญ สามารถส่งได้ที่ LINE: Khim_Nutpapan",
    closingBlessing: "ขออนุโมทนาบุญกับทุกท่าน สาธุ อนุโมทามิ",
  },

  closing: {
    sectionLabel: "ขอขอบพระคุณ",
    englishSubtitle: "With Blessings & Gratitude",
    thankYouTitle: "กราบขอบพระคุณทุกท่านเป็นอย่างสูง",
    thankYouMessage:
      "ทางครอบครัวแสนกันดีและเพลินทรัพย์ ขอกราบขอบพระคุณแขกผู้มีเกียรติ ญาติสนิท และมิตรสหายทุกท่านที่ให้เกียรติมาร่วมงานและร่วมอนุโมทนาบุญในมงคลพิธีอุปสมบทครั้งนี้ ขออภัยหากมิได้มาเรียนเชิญด้วยตนเอง",
    auspiciousBlessing:
      "“ขออำนาจคุณพระศรีรัตนตรัย และสิ่งศักดิ์สิทธิ์ทั้งหลายในสากลโลก โปรดดลบันดาลประทานพรให้ท่านและครอบครัว จงประสบแต่ความสุข ความเจริญ มีพลานามัยสมบูรณ์แข็งแรง และเจริญด้วยจตุรพิธพรชัย คือ อายุ วรรณะ สุขะ พละ ตลอดกาลนานเทอญ”",
    blessingSourceNote: "สาธุ อนุโมทามิ",
    contactsHeading: "ติดต่อสอบถาม",
    contacts: [
      {
        name: "ณัฐภาพรรณ์ เพลินทรัพย์ (ขิม)",
        relation: "ผู้ประสานงาน",
        phoneDisplay: "096-831-6071",
        phoneHref: "+66968316071",
        lineId: "Khim_Nutpapan",
      },
    ],
    lineCopyLabel: "คัดลอก LINE ID",
    lineCopiedLabel: "คัดลอกแล้ว",
    monogramLabel: "มงคลพิธีอุปสมบท • ๒๕๗๐",
    footerNote: "ครอบครัวแสนกันดีและเพลินทรัพย์ ขอร่วมอนุโมทนาบุญกับทุกท่าน",
  },
};
