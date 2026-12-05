/**
 * CMS-friendly Firm Configuration
 */
export const FIRM_INFO = {
  name: "PZ Law Firm",
  nameUr: "پی زیڈ لاء فرم",
  principal: "Bakhtawar Zafar, Advocate",
  principalUr: "بختاور ظفر، ایڈووکیٹ",
  principalTitle: "CEO & Founder",
  principalTitleUr: "سی ای او اور بانی",
  principalPhoto: "/images/bakhtawar-zafar.webp",
  tagline: "Tax and Corporate | Islamabad",
  taglineUr: "ٹیکس اور کارپوریٹ قانون | اسلام آباد",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://pzlawfirm.pk",
  address: "Office No. 13, Second Floor, Zaki Center, I-8 Markaz, Islamabad",
  addressUr: "آفس نمبر 13، دوسری منزل، ذکی سینٹر، آئی ایٹ مرکز، اسلام آباد",
  city: "Islamabad",
  country: "PK",
  phoneDisplay: "0333-2722414",
  phoneHref: "tel:+923332722414",
  whatsappNumber: "923332722414",
  whatsappHref:
    "https://wa.me/923332722414?text=Assalam-o-Alaikum%2C%20I%20would%20like%20to%20send%20an%20enquiry%20to%20PZ%20Law%20Firm.",
  email: "pz.lawfirmislamabad@gmail.com",
  emailHref: "mailto:pz.lawfirmislamabad@gmail.com",
  emailUr: "pz.lawfirmislamabad@gmail.com",
  hours: "Mon–Fri: 9:00 AM – 6:00 PM | Sat: 10:00 AM – 6:00 PM",
  hoursUr: "پیر تا جمعہ: صبح 9:00 تا شام 6:00 | ہفتہ: صبح 10:00 تا شام 6:00",
  workingHoursSchedule: [
    { day: "Monday", hours: "9:00 AM – 6:00 PM" },
    { day: "Tuesday", hours: "9:00 AM – 6:00 PM" },
    { day: "Wednesday", hours: "9:00 AM – 6:00 PM" },
    { day: "Thursday", hours: "9:00 AM – 6:00 PM" },
    { day: "Friday", hours: "9:00 AM – 6:00 PM" },
    { day: "Saturday", hours: "10:00 AM – 6:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  responseTimePromise: "one working day",
  responseTimePromiseUr: "ایک کاروباری دن",
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-XXXXXXXXXX",
  googleSearchConsoleVerification:
    process.env.NEXT_PUBLIC_GSC_VERIFICATION || "GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE",
  web3formsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "06b46dcd-ed9b-4aeb-97cb-0c385182b684",
  googleMapsQuery: "Zaki+Center+I-8+Markaz+Islamabad+Pakistan",
} as const;

export const NAVIGATION_ITEMS = [
  { label: "Home", labelUr: "صفحہ اول", href: "/" },
  { label: "About the Firm", labelUr: "فرم کا تعارف", href: "/about" },
  { label: "Our Team", labelUr: "ہماری ٹیم", href: "/about#team" },
  { label: "Practice Areas", labelUr: "شعبہ ہائے قانون", href: "/practice-areas" },
  {
    label: "Insights & Publications",
    labelUr: "مضامین و اشاعتیں",
    href: "/insights",
  },
  { label: "Contact", labelUr: "رابطہ", href: "/contact" },
] as const;

/** Secondary pages kept live but demoted from primary nav. */
export const SECONDARY_NAV_ITEMS = [
  { label: "Resources", labelUr: "وسائل", href: "/resources" },
  { label: "FAQ", labelUr: "سوالات", href: "/faq" },
] as const;

export const LEGAL_LINKS = [
  {
    label: "Disclaimer",
    labelUr: "دستبرداری",
    href: "/disclaimer",
  },
  {
    label: "Privacy Policy",
    labelUr: "رازداری کی پالیسی",
    href: "/privacy-policy",
  },
  {
    label: "Terms of Use",
    labelUr: "استعمال کی شرائط",
    href: "/terms-of-use",
  },
] as const;
