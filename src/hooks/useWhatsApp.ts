"use client";

import { useMemo } from "react";
import {
  buildConsultationWhatsAppMessage,
  buildWhatsAppUrl,
  type BookingMessagePayload,
} from "@/lib/whatsapp/whatsapp-utils";

export function useWhatsApp() {
  return useMemo(
    () => ({
      getUrl: (message?: string) => buildWhatsAppUrl(message),
      getBookingUrl: (payload: BookingMessagePayload) =>
        buildWhatsAppUrl(buildConsultationWhatsAppMessage(payload)),
      buildMessage: buildConsultationWhatsAppMessage,
    }),
    []
  );
}

