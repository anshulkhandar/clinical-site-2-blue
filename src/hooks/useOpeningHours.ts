"use client";

import { useEffect, useState } from "react";
import { getLocationOpenStatus, type OpenStatusResult } from "@/lib/maps/opening-hours-utils";
import type { LocationOpeningHours } from "@/types/clinic";

export function useOpeningHours(locationHours: LocationOpeningHours): OpenStatusResult | null {
  const [status, setStatus] = useState<OpenStatusResult | null>(null);

  useEffect(() => {
    const update = () => setStatus(getLocationOpenStatus(locationHours));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [locationHours]);

  return status;
}

