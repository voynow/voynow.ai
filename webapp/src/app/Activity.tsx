import Calendar from "./Calendar";

// The public calendar puts intensity on the cell and the count in a separate tooltip.
function parseCalendar(html: string) {
  const counts = new Map<string, number>();
  for (const [, id, count] of html.matchAll(/<tool-tip\b[^>]*for="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on/g)) {
    counts.set(id, count === "No" ? 0 : Number(count.replaceAll(",", "")));
  }

  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = cell.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1] ?? "");
    if (!date || !level || count === undefined) return [];
    days.push({ date, level: Number(level), count });
  }
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

export default async function Activity() {
  try {
    const response = await fetch("https://github.com/users/voynow/contributions", {
      next: { revalidate: 900 },
      headers: { "Accept-Language": "en-US" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const days = parseCalendar(await response.text());
    if (days.length < 365 || days.length > 371) throw new Error("Incomplete GitHub calendar");
    return <Calendar days={days} />;
  } catch (error) {
    console.warn("GitHub activity unavailable", error);
    return null;
  }
}
