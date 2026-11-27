// A file name can start with the item's date: "2026-10-09 Title of the post".
// The date orders the feed and is shown on the card; the rest is the title.
// Files without the prefix use the date they were added to Drive.

const PREFIX = /^(\d{4})-(\d{2})-(\d{2})\s+(?:[-–—]\s+)?(.+)$/s;

export type DatedName = { title: string; date?: string };

export function parseDatedName(name: string): DatedName {
  const match = PREFIX.exec(name.trim());
  if (!match) return { title: name };
  const [, year, month, day, title] = match;
  // Reject impossible dates like 2026-02-31 (they'd silently roll over).
  const date = new Date(Date.UTC(+year, +month - 1, +day));
  if (date.getUTCMonth() !== +month - 1 || date.getUTCDate() !== +day) return { title: name };
  return { title, date: `${year}-${month}-${day}` };
}

/** Sort key: the name's date when it has one, otherwise when the file was added. */
export const sortDate = (file: { name: string; createdTime: string }) =>
  parseDatedName(file.name).date ?? file.createdTime;

/** Newest first. Stable, so files with the same date keep Drive's order. */
export function newestFirst<T extends { name: string; createdTime: string }>(files: T[]): T[] {
  return files.toSorted((a, b) => {
    const [x, y] = [sortDate(a), sortDate(b)];
    return x < y ? 1 : x > y ? -1 : 0;
  });
}
