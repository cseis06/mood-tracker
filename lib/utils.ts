export function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

export function todayISO(date = new Date()) {
  return date.toISOString().slice(0, 10);
}
