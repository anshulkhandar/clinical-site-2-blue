import type { RateListData, SupportedLanguage } from "@/types/clinic";

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getRatePdfLabels(lang: SupportedLanguage) {
  const labels: Record<
    SupportedLanguage,
    {
      title: string;
      subtitle: string;
      demoBanner: string;
      serviceCol: string;
      unitCol: string;
      chargeCol: string;
      lastUpdated: string;
      regLabel: string;
      whatsappLabel: string;
      footerDisclaimer: string;
      pageLabel: string;
    }
  > = {
    en: {
      title: "PUBLIC CLINIC RATE CARD",
      subtitle: "Standard Ordinary Charges for Principal Services, Facilities, Procedures & Investigations",
      demoBanner: "",
      serviceCol: "Service / Description",
      unitCol: "Unit",
      chargeCol: "Charge (INR)",
      lastUpdated: "Last Updated",
      regLabel: "Clinic Reg. No",
      whatsappLabel: "WhatsApp Appointments",
      footerDisclaimer:
        "Charges shown are standard ordinary outpatient rates. Emergency / home visit fees are confirmed prior to visit. For emergencies call 108 / 112.",
      pageLabel: "Page",
    },
    mr: {
      title: "सार्वजनिक क्लिनिक दर पत्रक",
      subtitle: "प्रमुख वैद्यकीय सेवा, सुविधा, प्रक्रिया आणि निदान चाचण्यांचे सामान्य दर",
      demoBanner: "",
      serviceCol: "सेवा / तपशील",
      unitCol: "एकक",
      chargeCol: "दर (INR)",
      lastUpdated: "अद्ययावत दिनांक",
      regLabel: "क्लिनिक नोंदणी क्र.",
      whatsappLabel: "व्हॉट्सअॅप अपॉइंटमेंट",
      footerDisclaimer:
        "दर्शविलेले दर हे सामान्य बाह्यरुग्ण शुल्क आहेत. आपत्कालीन किंवा घरगुती भेटीचे शुल्क भेटीपूर्वी स्पष्ट केले जाते. आपत्कालीन स्थितीत १०८ / ११२ वर संपर्क साधा.",
      pageLabel: "पृष्ठ",
    },
    hi: {
      title: "सार्वजनिक क्लिनिक दर सूची",
      subtitle: "प्रमुख चिकित्सा सेवाओं, सुविधाओं, प्रक्रियाओं और जांचों के मानक शुल्क",
      demoBanner: "",
      serviceCol: "सेवा / विवरण",
      unitCol: "इकाई",
      chargeCol: "शुल्क (INR)",
      lastUpdated: "अंतिम अद्यतन",
      regLabel: "क्लिनिक पंजीकरण सं.",
      whatsappLabel: "व्हाट्सएप अपॉइंटमेंट",
      footerDisclaimer:
        "दिखाए गए शुल्क सामान्य बाह्यरोगी दरें हैं। होम विजिट या आपातकालीन शुल्क विजिट से पहले सूचित किए जाते हैं। आपात स्थिति में 108 / 112 पर कॉल करें।",
      pageLabel: "पृष्ठ",
    },
  };
  return labels[lang];
}

export function getCategoryOrder(rateList: RateListData) {
  return rateList.categories;
}

