export function greetingFor(date: Date): string {
  const h = date.getHours();
  if (h < 5) return "Still here with you";
  if (h < 12) return "Morning, gently";
  if (h < 17) return "Find your space";
  if (h < 21) return "Easing into evening";
  return "Winding down";
}

export function dateLabel(date: Date): string {
  return date.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
}
