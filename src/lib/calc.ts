import type { Drug } from "../data/drugs";

export interface DoseResult {
  allowed: boolean;
  reason?: string;
  headline: string;      // big display, e.g. "3.25 مل"
  doseMl?: number;       // for the syringe graphic
  rangeText?: string;    // "المدى: 2.75 – 4 مل"
  perDay: number;
  freqText: string;      // "3 مرات يوميًا"
  dailyText?: string;    // total per day
  courseText?: string;   // for antibiotics with courseDays selected
}

export function roundMl(ml: number): number {
  if (ml < 2) return Math.round(ml * 10) / 10;
  return Math.round(ml * 4) / 4;
}
export function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toString().replace(/\.0+$/, "").replace(/(\.\d)0$/, "$1");
}

const FREQ: Record<number, string> = {
  1: "مرة واحدة يوميًا", 2: "مرتان يوميًا", 3: "3 مرات يوميًا", 4: "4 مرات يوميًا", 6: "6 مرات يوميًا",
};
export const freqText = (n: number) => FREQ[n] ?? `${n} مرات يوميًا`;

export function ageLabel(months: number): string {
  if (months < 12) return `${months} ${months === 1 ? "شهر" : "أشهر"}`;
  const y = Math.floor(months / 12), m = months % 12;
  const ys = y === 1 ? "سنة" : y === 2 ? "سنتان" : `${y} سنوات`;
  return m ? `${ys} و${m} ${m === 1 ? "شهر" : "أشهر"}` : ys;
}

export function calcDose(drug: Drug, ageMonths: number, weightKg: number, concIdx = 0, courseDays?: number): DoseResult {
  if (ageMonths < drug.minMonths) {
    return { allowed: false, perDay: 0, freqText: "", headline: "—",
      reason: drug.minMonths >= 12
        ? `لا يُستخدم قبل عمر ${drug.minMonths / 12} ${drug.minMonths === 12 ? "سنة" : "سنوات"}`
        : `لا يُستخدم قبل عمر ${drug.minMonths} ${drug.minMonths === 1 ? "شهر" : "أشهر"}` };
  }
  const r = drug.rule;
  const conc = drug.concentrations?.[concIdx];

  if (r.kind === "band") {
    const band = r.bands.find(b =>
      (b.minMonths === undefined || ageMonths >= b.minMonths) &&
      (b.maxMonths === undefined || ageMonths <= b.maxMonths) &&
      (b.minKg === undefined || weightKg >= b.minKg) &&
      (b.maxKg === undefined || weightKg <= b.maxKg)) ?? r.bands[r.bands.length - 1];
    return { allowed: true, headline: band.doseText, doseMl: band.doseMl, perDay: band.perDay, freqText: freqText(band.perDay) };
  }

  if (r.kind === "supp") {
    const target = r.mgPerKg * weightKg;
    let best: { size: number; pieces: number } | null = null;
    for (const size of r.sizesMg) {
      const pieces = Math.round((target / size) * 2) / 2;
      if (pieces >= 0.5 && pieces <= 2 && (!best || pieces <= best.pieces)) best = { size, pieces };
    }
    if (!best) best = { size: r.sizesMg[r.sizesMg.length - 1], pieces: Math.max(0.5, Math.round((target / r.sizesMg[r.sizesMg.length - 1]) * 2) / 2) };
    const pieceText = best.pieces === 0.5 ? "نصف تحميلة" : best.pieces === 1 ? "تحميلة واحدة" : best.pieces === 1.5 ? "تحميلة ونصف" : "تحميلتان";
    return { allowed: true, headline: `${pieceText} ${best.size} ملغ`, perDay: r.perDay, freqText: freqText(r.perDay),
      dailyText: r.maxDayMgKg ? `الحد الأقصى اليومي: ${fmt(r.maxDayMgKg * weightKg)} ملغ — لا تتجاوز ${r.perDay} جرعات` : `لا تتجاوز ${r.perDay} جرعات يوميًا` };
  }

  if (r.kind === "drops") {
    const mgDay = r.mgPerKgDay * weightKg;
    const mlDose = mgDay / r.perDay / r.mgPerMl;
    let drops = Math.round(mlDose * r.dropsPerMl);
    if (r.maxDropsDose) drops = Math.min(drops, r.maxDropsDose);
    return { allowed: true, headline: `${drops} قطرة`, perDay: r.perDay, freqText: freqText(r.perDay),
      rangeText: `تعادل تقريبًا ${fmt(roundMl(mlDose))} مل في الجرعة` };
  }

  // mg/kg rules need a concentration
  if (!conc) return { allowed: true, headline: "—", perDay: r.perDay, freqText: freqText(r.perDay) };

  if (r.kind === "mgkg-dose") {
    const mgTyp = Math.min(r.typ * weightKg, r.maxSingleMg ?? Infinity);
    const mgLow = Math.min(r.low * weightKg, r.maxSingleMg ?? Infinity);
    const mgHigh = Math.min(r.high * weightKg, r.maxSingleMg ?? Infinity);
    const ml = roundMl(mgTyp / conc.mgPerMl);
    const mlLow = roundMl(mgLow / conc.mgPerMl), mlHigh = roundMl(mgHigh / conc.mgPerMl);
    const dayMg = mgTyp * r.perDay;
    return { allowed: true, headline: `${fmt(ml)} مل`, doseMl: ml, perDay: r.perDay, freqText: freqText(r.perDay),
      rangeText: mlLow !== mlHigh ? `المدى الآمن: ${fmt(mlLow)} – ${fmt(mlHigh)} مل (${fmt(mgTyp)} ملغ في الجرعة)` : `الجرعة: ${fmt(mgTyp)} ملغ`,
      dailyText: `الإجمالي اليومي: ${fmt(roundMl(dayMg / conc.mgPerMl))} مل (${fmt(dayMg)} ملغ)` };
  }

  if (r.kind === "mlkg-day") {
    const dayMl = Math.min(r.typ * weightKg, r.maxDayMl);
    const dayLow = Math.min(r.low * weightKg, r.maxDayMl), dayHigh = Math.min(r.high * weightKg, r.maxDayMl);
    const ml = roundMl(dayMl / r.perDay), mlLow = roundMl(dayLow / r.perDay), mlHigh = roundMl(dayHigh / r.perDay);
    return { allowed: true, headline: `${fmt(ml)} مل`, doseMl: ml, perDay: r.perDay, freqText: freqText(r.perDay),
      rangeText: mlLow !== mlHigh ? `المدى: ${fmt(mlLow)} – ${fmt(mlHigh)} مل في اليوم` : undefined,
      dailyText: `الإجمالي اليومي: ${fmt(roundMl(dayMl))} مل` };
  }
  // mgkg-day (a concentration may override the daily division and the dose range, e.g. Augmentin ES-600)
  const perDay = conc.perDay ?? r.perDay;
  const dv = conc.dose ?? r;
  const dayTyp = Math.min(dv.typ * weightKg, r.maxDayMg ?? Infinity);
  const dayLow = Math.min(dv.low * weightKg, r.maxDayMg ?? Infinity);
  const dayHigh = Math.min(dv.high * weightKg, r.maxDayMg ?? Infinity);
  const doseMg = dayTyp / perDay;
  const ml = roundMl(doseMg / conc.mgPerMl);
  const mlLow = roundMl(dayLow / perDay / conc.mgPerMl), mlHigh = roundMl(dayHigh / perDay / conc.mgPerMl);
  const res: DoseResult = { allowed: true, headline: `${fmt(ml)} مل`, doseMl: ml, perDay, freqText: freqText(perDay),
    rangeText: mlLow !== mlHigh ? `المدى الآمن: ${fmt(mlLow)} – ${fmt(mlHigh)} مل في الجرعة` : undefined,
    dailyText: `الإجمالي اليومي: ${fmt(roundMl(dayTyp / conc.mgPerMl))} مل (${fmt(dayTyp)} ملغ)` };
  if (courseDays && drug.courseDays?.length) {
    res.courseText = `إجمالي الكورس (${courseDays} أيام): ${fmt(roundMl((dayTyp / conc.mgPerMl) * courseDays))} مل`;
  }
  return res;
}
