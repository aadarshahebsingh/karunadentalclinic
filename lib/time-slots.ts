import { siteConfig } from "./site-config";

function parseTime(time: string): { hours: number; minutes: number } {
  const [hours, minutes] = time.split(":").map(Number);
  return { hours, minutes };
}

function formatTime(hours: number, minutes: number): string {
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  const displayMinutes = minutes.toString().padStart(2, "0");
  return `${displayHours}:${displayMinutes} ${period}`;
}

export function generateTimeSlots(
  dayOfWeek: number,
  intervalMinutes = siteConfig.businessHours.slotIntervalMinutes
): string[] {
  const isSaturday = dayOfWeek === 6;
  const hours =
    isSaturday && siteConfig.businessHours.saturday
      ? siteConfig.businessHours.saturday
      : siteConfig.businessHours.weekdays;

  if (siteConfig.businessHours.closedDays.includes(dayOfWeek)) {
    return [];
  }

  const start = parseTime(hours.open);
  const end = parseTime(hours.close);
  const slots: string[] = [];

  let currentHours = start.hours;
  let currentMinutes = start.minutes;

  while (
    currentHours < end.hours ||
    (currentHours === end.hours && currentMinutes < end.minutes)
  ) {
    slots.push(formatTime(currentHours, currentMinutes));
    currentMinutes += intervalMinutes;
    if (currentMinutes >= 60) {
      currentHours += Math.floor(currentMinutes / 60);
      currentMinutes = currentMinutes % 60;
    }
  }

  return slots;
}
