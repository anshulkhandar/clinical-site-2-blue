import type { DaySchedule, LocationOpeningHours } from "@/types/clinic";

export interface OpenStatusResult {
  isOpen: boolean;
  statusLabel: string;
  detailLabel: string;
  currentDayName: string;
}

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;
const DAY_LABELS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function formatTime12h(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "pm" : "am";
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

function getZonedNow(timezone: string, referenceDate?: Date) {
  const date = referenceDate ?? new Date();
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = fmt.formatToParts(date);
  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = p.value;
  }

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const dayIndex = weekdayMap[map.weekday] ?? date.getDay();
  const hour = Number(map.hour === "24" ? "0" : map.hour);
  const minute = Number(map.minute);

  return {
    isoDate: `${map.year}-${map.month}-${map.day}`,
    dayIndex,
    dayKey: DAY_KEYS[dayIndex],
    currentMinutes: hour * 60 + minute,
  };
}

export function getLocationOpenStatus(
  locationHours: LocationOpeningHours,
  referenceDate?: Date
): OpenStatusResult {
  const now = getZonedNow(locationHours.timezone || "Asia/Kolkata", referenceDate);
  const holiday = locationHours.holidayOverrides.find((h) => h.date === now.isoDate);

  if (holiday?.closed) {
    return {
      isOpen: false,
      statusLabel: "Closed Today",
      detailLabel: `Holiday (${holiday.label})`,
      currentDayName: DAY_LABELS[now.dayIndex],
    };
  }

  const intervals: DaySchedule[] =
    holiday && !holiday.closed && holiday.intervals
      ? holiday.intervals
      : locationHours.schedule[now.dayKey] ?? [];

  for (const slot of intervals) {
    const start = toMinutes(slot.open);
    const end = toMinutes(slot.close);
    if (now.currentMinutes >= start && now.currentMinutes < end) {
      return {
        isOpen: true,
        statusLabel: "Open Now",
        detailLabel: `Closes at ${formatTime12h(slot.close)} IST`,
        currentDayName: DAY_LABELS[now.dayIndex],
      };
    }
  }

  const nextToday = intervals.find((slot) => toMinutes(slot.open) > now.currentMinutes);
  if (nextToday) {
    return {
      isOpen: false,
      statusLabel: "Closed Now",
      detailLabel: `Opens today at ${formatTime12h(nextToday.open)} IST`,
      currentDayName: DAY_LABELS[now.dayIndex],
    };
  }

  // Look ahead up to 7 days for the next open slot
  for (let offset = 1; offset <= 7; offset++) {
    const idx = (now.dayIndex + offset) % 7;
    const nextSlots = locationHours.schedule[DAY_KEYS[idx]] ?? [];
    if (nextSlots.length > 0) {
      const dayLabel = offset === 1 ? "tomorrow" : DAY_LABELS[idx];
      return {
        isOpen: false,
        statusLabel: "Closed Now",
        detailLabel: `Opens ${dayLabel} at ${formatTime12h(nextSlots[0].open)} IST`,
        currentDayName: DAY_LABELS[now.dayIndex],
      };
    }
  }

  return {
    isOpen: false,
    statusLabel: "By Appointment",
    detailLabel: "Message on WhatsApp for urgent slots",
    currentDayName: DAY_LABELS[now.dayIndex],
  };
}

