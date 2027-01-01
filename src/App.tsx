import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, DRUGS, type Drug } from "./data/drugs";
import { calcDose, ageLabel } from "./lib/calc";

const FOOD: Record<string, string> = { with: "مع الطعام 🍽️", before: "قبل الطعام", any: "مع الطعام أو بدونه" };

function load<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
}
function save(key: string, v: unknown) { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* ignore */ } }

function Syringe({ ml }: { ml: number }) {
  const max = ml <= 2.5 ? 2.5 : ml <= 5 ? 5 : 10;
  const pct = Math.min(100, (ml / max) * 100);
  const ticks = max === 2.5 ? [0, 0.5, 1, 1.5, 2, 2.5] : max === 5 ? [0, 1, 2, 3, 4, 5] : [0, 2, 4, 6, 8, 10];
  return (
    <div className="syringe" dir="ltr" aria-label={`سرنجة ${max} مل`}>
      <div className="syr-barrel">
        <div className="syr-fill" style={{ width: `${pct}%` }} />
        {ticks.map((t) => (
          <div key={t} className="syr-tick" style={{ left: `${(t / max) * 100}%` }}><span>{t}</span></div>
        ))}
      </div>
      <div className="syr-tip" />
      <div className="syr-plunger" />
      <div className="syr-label">اسحب حتى علامة {ml} مل — سرنجة {max} مل</div>
    </div>
  );
}

function DrugDetail({ drug, ageMonths, weight, onClose, fav, onFav }: {
  drug: Drug; ageMonths: number; weight: number; onClose: () => void; fav: boolean; onFav: () => void;
}) {
  const [concIdx, setConcIdx] = useState(0);
  const [days, setDays] = useState(drug.courseDays?.[1] ?? drug.courseDays?.[0] ?? 7);
  const res = calcDose(drug, ageMonths, weight, concIdx, days);
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <button className="sheet-close" onClick={onClose}>✕</button>
        <div className="sheet-head">
          <div>
            <h2>{drug.nameAr}</h2>
            <div className="sheet-sub">{drug.nameEn} — {drug.ingredient} · {drug.formAr}</div>
          </div>
          <button className={`fav-btn ${fav ? "on" : ""}`} onClick={onFav}>{fav ? "⭐" : "☆"}</button>
        </div>

        {!res.allowed ? (
          <div className="not-allowed">⛔ {res.reason}</div>
        ) : (
          <>
            <div className="dose-hero">
              <div className="dose-big">{res.headline}</div>
              <div className="dose-freq">{res.freqText}</div>
              {res.rangeText && <div className="dose-range">{res.rangeText}</div>}
            </div>
            {res.doseMl !== undefined && res.doseMl > 0 && <Syringe ml={res.doseMl} />}
            <div className="tiles">
              {drug.food && <div className="tile"><span>الأكل</span><b>{FOOD[drug.food]}</b></div>}
              <div className="tile"><span>العمر الأدنى</span><b>{drug.minMonths === 0 ? "من الولادة" : ageLabel(drug.minMonths)}</b></div>
              {res.dailyText && <div className="tile wide"><span>اليوم كامل</span><b>{res.dailyText}</b></div>}
              {res.courseText && <div className="tile wide"><span>الكورس</span><b>{res.courseText}</b></div>}
            </div>
            {drug.concentrations && drug.concentrations.length > 1 && (
              <div className="picker">
                <span>التركيز:</span>
                {drug.concentrations.map((c, i) => (
                  <button key={c.label} className={i === concIdx ? "chip on" : "chip"} onClick={() => setConcIdx(i)}>{c.label}</button>
                ))}
              </div>
            )}
            {drug.courseDays && (
              <div className="picker">
                <span>مدة الكورس:</span>
                {drug.courseDays.map((d) => (
                  <button key={d} className={d === days ? "chip on" : "chip"} onClick={() => setDays(d)}>{d} أيام</button>
                ))}
              </div>
            )}
          </>
        )}

        <div className="info-box">
          <h3>📌 الاستخدام</h3>
          <p>{drug.uses}</p>
          <h3>⚠️ تنبيهات</h3>
          <p>{drug.caution}</p>
        </div>
        {drug.rx && <div className="rx-note">هذا الدواء يُصرف ويُستخدم بتوجيه طبيب — الحاسبة لا تغني عن الوصفة.</div>}
      </div>
    </div>
  );
}

export default function App() {
  const [years, setYears] = useState(2);
  const [months, setMonths] = useState(6);
  const [weight, setWeight] = useState(13);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"cats" | "fav" | "recent">("cats");
  const [cat, setCat] = useState<string>("fever");
  const [selected, setSelected] = useState<Drug | null>(null);
  const [favs, setFavs] = useState<string[]>(() => load("dose-favs", []));
  const [recent, setRecent] = useState<string[]>(() => load("dose-recent", []));
  const ageMonths = years * 12 + months;

  useEffect(() => { save("dose-favs", favs); }, [favs]);
  useEffect(() => { save("dose-recent", recent); }, [recent]);

  const catCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of CATEGORIES) m.set(c.id, DRUGS.filter((d) => d.cats.includes(c.id) && ageMonths >= d.minMonths).length);
    return m;
  }, [ageMonths]);

  const visible = useMemo(() => {
    const q = query.trim();
    if (q) return DRUGS.filter((d) => d.nameAr.includes(q) || d.nameEn.toLowerCase().includes(q.toLowerCase()) || d.ingredient.toLowerCase().includes(q.toLowerCase()));
    if (tab === "fav") return DRUGS.filter((d) => favs.includes(d.id));
    if (tab === "recent") return recent.map((id) => DRUGS.find((d) => d.id === id)).filter(Boolean) as Drug[];
    return DRUGS.filter((d) => d.cats.includes(cat));
  }, [query, tab, cat, favs, recent]);

  const open = (d: Drug) => {
    setSelected(d);
    setRecent((r) => [d.id, ...r.filter((x) => x !== d.id)].slice(0, 12));
  };
  const toggleFav = (id: string) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const quickAges: [string, number, number][] = [
    ["شهر", 0, 1], ["٦ شهور", 0, 6], ["سنة", 1, 0], ["سنتان", 2, 0], ["٤ سنوات", 4, 0], ["٦ سنوات", 6, 0], ["٩ سنوات", 9, 0], ["١٢ سنة", 12, 0],
  ];

  return (
    <div className="app">
      <header>
        <div className="brand"><span className="brand-icon">💊</span>
          <div><h1>جرعة طفلي</h1><p>حاسبة جرعات الأطفال بالعمر والوزن</p></div>
        </div>
      </header>
      <div className="draft-banner">نسخة تجريبية — الجرعات قيد المراجعة الطبية، ولا تغني عن استشارة الطبيب أو الصيدلي</div>

      <section className="child-card">
        <div className="child-row">
          <div className="ctl">
            <label>العمر</label>
            <div className="stepper">
              <button onClick={() => setYears(Math.max(0, years - 1))}>−</button>
              <span>{years} سنة</span>
              <button onClick={() => setYears(Math.min(12, years + 1))}>+</button>
            </div>
            <div className="stepper">
              <button onClick={() => setMonths(Math.max(0, months - 1))}>−</button>
              <span>{months} شهر</span>
              <button onClick={() => setMonths(Math.min(11, months + 1))}>+</button>
            </div>
          </div>
          <div className="ctl">
            <label>الوزن (كغ)</label>
            <div className="stepper">
              <button onClick={() => setWeight(Math.max(3, +(weight - 0.5).toFixed(1)))}>−</button>
              <span>{weight}</span>
              <button onClick={() => setWeight(Math.min(60, +(weight + 0.5).toFixed(1)))}>+</button>
            </div>
            <input type="range" min={3} max={60} step={0.5} value={weight} onChange={(e) => setWeight(+e.target.value)} />
          </div>
        </div>
        <div className="quick-ages">
          {quickAges.map(([label, y, m]) => (
            <button key={label} className={years === y && months === m ? "chip on" : "chip"} onClick={() => { setYears(y); setMonths(m); }}>{label}</button>
          ))}
        </div>
        <div className="child-summary">الطفل: {ageLabel(ageMonths)} — {weight} كغ</div>
      </section>

      <div className="search">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="🔍 ابحث عن دواء… (أدول، باراسيتامول، Amoxicillin)" />
        {query && <button onClick={() => setQuery("")}>✕ مسح</button>}
      </div>

      {!query && (
        <>
          <div className="tabs">
            <button className={tab === "cats" ? "on" : ""} onClick={() => setTab("cats")}>🗂️ الفئات</button>
            <button className={tab === "fav" ? "on" : ""} onClick={() => setTab("fav")}>⭐ المفضلة</button>
            <button className={tab === "recent" ? "on" : ""} onClick={() => setTab("recent")}>🕘 الأخيرة</button>
          </div>
          {tab === "cats" && (
            <div className="cat-grid">
              {CATEGORIES.map((c) => (
                <button key={c.id} className={cat === c.id ? "cat on" : "cat"} onClick={() => setCat(c.id)}>
                  <span className="cat-icon">{c.icon}</span>
                  <span className="cat-label">{c.label}</span>
                  <span className="cat-count">{catCounts.get(c.id)}</span>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <main className="list">
        {visible.length === 0 && <div className="empty">لا توجد أدوية مطابقة.</div>}
        {visible.map((d) => {
          const res = calcDose(d, ageMonths, weight);
          return (
            <button key={d.id} className={`card ${res.allowed ? "" : "blocked"}`} onClick={() => open(d)}>
              <div className="card-main">
                <div className="card-name">{d.nameAr} <span className="card-form">{d.formAr}</span></div>
                <div className="card-ing">{d.nameEn} — {d.ingredient}</div>
                {res.allowed
                  ? <div className="card-dose">الجرعة: <b>{res.headline}</b> · {res.freqText}</div>
                  : <div className="card-dose no">⛔ {res.reason}</div>}
              </div>
              <div className="card-side">
                {d.rx && <span className="rx-badge">بوصفة</span>}
                <span className={res.allowed ? "ok-badge" : "no-badge"}>{res.allowed ? "✓ مناسب" : "✕ لا يناسب"}</span>
              </div>
            </button>
          );
        })}
      </main>

      <footer>
        <p>الجرعات مبنية على نشرات الأدوية والمراجع القياسية (BNF for Children) — <b>مسودة قيد المراجعة</b>.</p>
        <p>هذه الحاسبة أداة مساعدة للأهل ولا تغني أبدًا عن استشارة الطبيب أو الصيدلي، خاصة للرضّع أقل من 3 أشهر أو عند وجود أمراض مزمنة.</p>
        <p className="foot-brand">جرعة طفلي © 2027</p>
      </footer>

      {selected && (
        <DrugDetail drug={selected} ageMonths={ageMonths} weight={weight} onClose={() => setSelected(null)}
          fav={favs.includes(selected.id)} onFav={() => toggleFav(selected.id)} />
      )}
    </div>
  );
}
