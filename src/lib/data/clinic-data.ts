import siteData from "@/data/demo-clinic/site.json";
import doctorData from "@/data/demo-clinic/doctor.json";
import doctorQuoteData from "@/data/demo-clinic/doctor-quote.json";
import conditionsData from "@/data/demo-clinic/conditions.json";
import consultationData from "@/data/demo-clinic/consultation-options.json";
import rateListData from "@/data/demo-clinic/rate-list.json";
import clinicRegData from "@/data/demo-clinic/clinic-registration.json";
import doctorRegData from "@/data/demo-clinic/doctor-registration.json";
import reviewsData from "@/data/demo-clinic/reviews.json";
import healthTipsData from "@/data/demo-clinic/health-tips.json";
import articlesData from "@/data/demo-clinic/articles.json";
import locationsData from "@/data/demo-clinic/locations.json";
import openingHoursData from "@/data/demo-clinic/opening-hours.json";
import bookingData from "@/data/demo-clinic/booking.json";
import contactData from "@/data/demo-clinic/contact.json";
import faqsData from "@/data/demo-clinic/faqs.json";
import privacyData from "@/data/demo-clinic/privacy.json";
import disclaimerData from "@/data/demo-clinic/disclaimer.json";
import footerData from "@/data/demo-clinic/footer.json";
import navigationData from "@/data/demo-clinic/navigation.json";
import servicesData from "@/data/demo-clinic/services.json";

import type {
  SiteConfigData,
  NavigationData,
  DoctorData,
  DoctorQuoteData,
  ConditionItem,
  ConsultationOption,
  RateListData,
  ClinicRegistrationData,
  DoctorRegistrationData,
  ReviewsData,
  HealthTipsData,
  HealthArticle,
  ClinicLocation,
  OpeningHoursData,
  FaqItem,
  FooterData,
} from "@/types/clinic";

export const getSiteData = () => siteData as SiteConfigData;
export const getNavigationData = () => navigationData as NavigationData;
export const getDoctorData = () => doctorData as DoctorData;
export const getDoctorQuoteData = () => doctorQuoteData as DoctorQuoteData;
export const getConditionsData = () => conditionsData.conditions as ConditionItem[];
export const getConditionBySlug = (slug: string) =>
  (conditionsData.conditions as ConditionItem[]).find((c) => c.slug === slug);
export const getConsultationOptions = () =>
  consultationData.options as ConsultationOption[];
export const getRateListData = () => rateListData as RateListData;
export const getClinicRegistrationData = () =>
  clinicRegData as ClinicRegistrationData;
export const getDoctorRegistrationData = () =>
  doctorRegData as DoctorRegistrationData;
export const getReviewsData = () => reviewsData as ReviewsData;
export const getHealthTipsData = () => healthTipsData as HealthTipsData;
export const getArticlesData = () => articlesData.articles as HealthArticle[];
export const getArticleBySlug = (slug: string) =>
  (articlesData.articles as HealthArticle[]).find((a) => a.slug === slug);
export const getLocationsData = () => locationsData.locations as ClinicLocation[];
export const getOpeningHoursData = () => openingHoursData as OpeningHoursData;
export const getBookingData = () => bookingData;
export const getContactData = () => contactData;
export const getServicesData = () => servicesData;
export const getFaqsData = () => faqsData.faqs as FaqItem[];
export const getPrivacyData = () => privacyData;
export const getDisclaimerData = () => disclaimerData;
export const getFooterData = () => footerData as FooterData;

