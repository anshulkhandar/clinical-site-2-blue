export type SupportedLanguage = "en" | "mr" | "hi";

export type LocalizedText = Record<SupportedLanguage, string>;

export interface SiteConfigData {
  demoMode: boolean;
  demoNotice: string;
  siteName: string;
  clinicName: string;
  shortInitials: string;
  tagline: string;
  description: string;
  logo: string;
  timezone: string;
  siteUrl: string;
  whatsapp: {
    countryCode: string;
    number: string;
    display: string;
    defaultMessage: string;
  };
  contactPhone: string;
  email: string;
  primaryLocationShort: string;
  enabledSections: Record<string, boolean>;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationData {
  items: NavItem[];
  bookCtaLabel: string;
  whatsappCtaLabel: string;
}

export interface DoctorQuickFact {
  label: string;
  value: string;
  subvalue?: string;
}

export interface DoctorData {
  demoMode: boolean;
  fullName: string;
  shortName: string;
  qualifications: string;
  speciality: string;
  subheadline: string;
  heroEyebrow: string;
  heroDescription: string;
  photograph: string;
  aboutPhotograph: string;
  experienceYears: string;
  registrationNumber: string;
  medicalCouncil: string;
  hospitalAssociations: string[];
  areasOfExpertise: string[];
  biographyParagraphs: string[];
  education: { degree: string; institution: string; year: string }[];
  training: string[];
  approachPoints: string[];
  quickStats: { value: string; label: string }[];
  heroFacts: DoctorQuickFact[];
}

export interface DoctorQuoteData {
  demoMode: boolean;
  eyebrow: string;
  quote: string;
  author: string;
  qualifications: string;
  speciality: string;
}

export interface ConditionItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  icon: string;
  introduction: string;
  commonInfo: string;
  symptoms: string[];
  diagnosisInfo: string;
  managementInfo: string;
  relatedConsultationId: string;
  relatedServices: string[];
}

export interface ConsultationOption {
  id: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  priceDisplay: string;
  priceAmount: number | null;
  duration: string;
  location: string;
  operatingHours: string;
  description: string;
  included: string[];
  followUpInfo: string;
  ctaLabel: string;
  ctaType: "book" | "whatsapp";
  bookingMessage: string;
  emergencyNote?: string;
}

export interface RateItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  unit: LocalizedText;
  notes?: LocalizedText;
}

export interface RateCategory {
  id: "services" | "facilities" | "procedures" | "investigations";
  label: LocalizedText;
  items: RateItem[];
}

export interface RateListData {
  demoMode: boolean;
  currency: string;
  currencySymbol: string;
  lastUpdated: string;
  languages: SupportedLanguage[];
  languageLabels: Record<SupportedLanguage, string>;
  categories: RateCategory[];
}

export interface ClinicRegistrationData {
  demoMode: boolean;
  clinicName: string;
  registrationNumber: string;
  registrationAuthority: string;
  issueDate: string;
  validThrough: string;
  address: string;
  certificateTitle: string;
  certificateImage: string;
  notes: string;
}

export interface DoctorCredentialEntry {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  speciality: string;
  registrationCouncil: string;
  registrationNumber: string;
  experience: string;
  certificateTitle: string;
  certificateImage: string;
}

export interface DoctorRegistrationData {
  demoMode: boolean;
  doctors: DoctorCredentialEntry[];
}

export interface PatientReview {
  id: string;
  initials: string;
  patientName: string;
  source: string;
  date: string;
  rating: number;
  text: string;
  isSample: boolean;
}

export interface ReviewsData {
  demoMode: boolean;
  summaryRating: string;
  summaryLabel: string;
  reviews: PatientReview[];
}

export interface HealthTip {
  id: string;
  category: string;
  title: string;
  explanation: string;
  duration: string;
  thumbnail: string;
  keyTakeaways: string[];
}

export interface HealthTipsData {
  demoMode: boolean;
  handle: string;
  profileUrl: string;
  tips: HealthTip[];
}

export interface HealthArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  image: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
}

export interface ClinicLocation {
  id: string;
  label: string;
  name: string;
  shortName: string;
  address: string;
  landmark: string;
  cityPin: string;
  opdDaysSummary: string;
  hoursSummary: string;
  phone: string;
  directionsUrl: string;
  mapEmbedUrl: string;
}

export interface DaySchedule {
  open: string;
  close: string;
}

export interface LocationOpeningHours {
  locationId: string;
  locationName: string;
  timezone: string;
  schedule: Record<string, DaySchedule[]>; // "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun"
  holidayOverrides: { date: string; label: string; closed: boolean; intervals?: DaySchedule[] }[];
}

export interface OpeningHoursData {
  timezone: string;
  sundayNote: string;
  locations: LocationOpeningHours[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FooterData {
  demoMode: boolean;
  description: string;
  practiceLinks: NavItem[];
  legalLinks: NavItem[];
  copyright: string;
  disclaimerNote: string;
}

