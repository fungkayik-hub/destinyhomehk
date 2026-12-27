/** 流年報告年份：11–12 月預設賣下一年流年，同首頁推廣一致。香港時間計。 */
export function forecastYear(now = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Hong_Kong",
    year: "numeric",
    month: "numeric",
  }).formatToParts(now);
  const year = Number(parts.find((x) => x.type === "year")?.value);
  const month = Number(parts.find((x) => x.type === "month")?.value);
  return month >= 11 ? year + 1 : year;
}
