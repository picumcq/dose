// Pediatric dose data — SAUDI MARKET EDITION (v2, 2027-01-01).
// Product list and concentrations verified against Al-Dawaa and Nahdi online
// stores (see dose-app inventories). Dose rules are standard label / BNFc-style
// rules — DRAFT pending Dr. Sajjad's clinical review and Harriet Lane/BNFc
// cross-check. Nothing is copied from any existing app's database.

export interface Concentration { label: string; mgPerMl: number; perDay?: number; dose?: { low: number; typ: number; high: number } }

export type Rule =
  | { kind: "mgkg-dose"; low: number; typ: number; high: number; perDay: number; maxSingleMg?: number; maxDayMgKg?: number; maxDayMg?: number }
  | { kind: "mgkg-day"; low: number; typ: number; high: number; perDay: number; maxDayMg?: number }
  | { kind: "mlkg-day"; low: number; typ: number; high: number; perDay: number; maxDayMl: number }
  | { kind: "band"; bands: Band[] }
  | { kind: "supp"; sizesMg: number[]; mgPerKg: number; perDay: number; maxDayMgKg?: number }
  | { kind: "drops"; dropsPerMl: number; mgPerMl: number; mgPerKgDay: number; perDay: number; maxDropsDose?: number };

export interface Band {
  minMonths?: number; maxMonths?: number; minKg?: number; maxKg?: number;
  doseText: string; doseMl?: number; perDay: number;
}

export interface Drug {
  id: string;
  nameAr: string;
  nameEn: string;
  ingredient: string;
  cats: string[];
  formAr: string;
  concentrations?: Concentration[];
  rule: Rule;
  minMonths: number;
  food?: "with" | "any" | "before";
  rx?: boolean;
  courseDays?: number[];
  uses: string;
  caution: string;
}

export interface Category { id: string; label: string; icon: string }

export const CATEGORIES: Category[] = [
  { id: "fever", label: "حرارة وألم", icon: "🌡️" },
  { id: "antibiotics", label: "مضادات حيوية", icon: "🦠" },
  { id: "runny", label: "رشح واحتقان", icon: "👃" },
  { id: "dry-cough", label: "كحة جافة", icon: "😮‍💨" },
  { id: "wet-cough", label: "كحة بلغمية", icon: "🫁" },
  { id: "wheeze", label: "كحة مع أزيز", icon: "💨" },
  { id: "antihistamine", label: "مضادات الهستامين", icon: "🤲" },
  { id: "cortisone", label: "كورتيزون", icon: "💊" },
  { id: "drops", label: "القطرات", icon: "💧" },
  { id: "diarrhea", label: "إسهال", icon: "🚽" },
  { id: "constipation", label: "إمساك", icon: "🍑" },
  { id: "vomiting", label: "تقيؤ", icon: "🤢" },
  { id: "colic", label: "مغص وغازات", icon: "🍼" },
  { id: "herbal", label: "شرابات عشبية", icon: "🌿" },
];

export const DRUGS: Drug[] = [
  // ---------- Fever & pain (Saudi-verified) ----------
  { id: "adol-syrup", nameAr: "أدول شراب", nameEn: "Adol Syrup", ingredient: "Paracetamol", cats: ["fever"], formAr: "شراب",
    concentrations: [{ label: "120 ملغ / 5 مل", mgPerMl: 24 }],
    rule: { kind: "mgkg-dose", low: 10, typ: 15, high: 15, perDay: 4, maxDayMgKg: 60 },
    minMonths: 2, food: "any", uses: "خافض حرارة ومسكن ألم (تسنين، أذن، بعد التطعيم).", caution: "لا تتجاوز 4 جرعات في 24 ساعة، ولا تجمعه مع دواء آخر يحتوي باراسيتامول." },
  { id: "panadol-syrup", nameAr: "بنادول أطفال", nameEn: "Panadol Baby & Infant", ingredient: "Paracetamol", cats: ["fever"], formAr: "شراب",
    concentrations: [{ label: "120 ملغ / 5 مل", mgPerMl: 24 }],
    rule: { kind: "mgkg-dose", low: 10, typ: 15, high: 15, perDay: 4, maxDayMgKg: 60 },
    minMonths: 2, food: "any", uses: "خافض حرارة ومسكن ألم للرضّع والأطفال.", caution: "نفس مادة أدول — لا تجمعهما معًا. لا تتجاوز 4 جرعات في 24 ساعة." },
  { id: "adol-drops", nameAr: "أدول قطرات", nameEn: "Adol Drops", ingredient: "Paracetamol", cats: ["fever", "drops"], formAr: "قطرات",
    concentrations: [{ label: "100 ملغ / 1 مل", mgPerMl: 100 }],
    rule: { kind: "mgkg-dose", low: 10, typ: 15, high: 15, perDay: 4, maxDayMgKg: 60 },
    minMonths: 2, food: "any", uses: "خافض حرارة ومسكن للرضّع.", caution: "انتبه: القطرات مركّزة — الجرعة بالمل صغيرة. لا تتجاوز 4 جرعات يوميًا." },
  { id: "adol-supp", nameAr: "أدول تحاميل", nameEn: "Adol Suppositories", ingredient: "Paracetamol", cats: ["fever"], formAr: "تحاميل",
    rule: { kind: "supp", sizesMg: [125, 250], mgPerKg: 15, perDay: 4, maxDayMgKg: 60 },
    minMonths: 3, food: "any", uses: "خافض حرارة عند التقيؤ أو رفض الشراب.", caution: "لا تتجاوز 4 جرعات في 24 ساعة من كل أشكال الباراسيتامول مجتمعة." },
  { id: "brufen", nameAr: "بروفين / بروفينال", nameEn: "Brufen / Profinal", ingredient: "Ibuprofen", cats: ["fever"], formAr: "شراب",
    concentrations: [{ label: "100 ملغ / 5 مل", mgPerMl: 20 }],
    rule: { kind: "mgkg-dose", low: 5, typ: 10, high: 10, perDay: 3, maxDayMgKg: 40 },
    minMonths: 6, food: "with", uses: "خافض حرارة ومسكن ومضاد التهاب.", caution: "يُعطى مع الأكل أو الحليب. تجنّبه عند الجفاف أو مشاكل الكلى أو الربو الحساس للمسكنات." },
  { id: "voltaren-supp", nameAr: "فولتارين تحاميل", nameEn: "Voltaren Suppositories", ingredient: "Diclofenac", cats: ["fever"], formAr: "تحاميل",
    rule: { kind: "supp", sizesMg: [12.5, 25], mgPerKg: 1, perDay: 3, maxDayMgKg: 3 },
    minMonths: 12, food: "any", rx: true, uses: "مسكن وخافض حرارة قوي، غالبًا بعد العمليات أو عند فشل غيره.", caution: "بوصفة طبيب. لا يجمع مع مسكنات أخرى من نفس العائلة (بروفين)." },

  // ---------- Antibiotics (Saudi brands) ----------
  { id: "amoxicillin", nameAr: "أموكسيسيلين (ريموكس/إيموكس)", nameEn: "Amoxicillin (Remox/Emox)", ingredient: "Amoxicillin", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "125 ملغ / 5 مل", mgPerMl: 25 }, { label: "250 ملغ / 5 مل", mgPerMl: 50 }],
    rule: { kind: "mgkg-day", low: 25, typ: 40, high: 50, perDay: 3 },
    minMonths: 1, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي واسع الاستخدام: أذن وسطى، جيوب، لوز، صدر، مسالك.", caution: "أكمل الكورس كاملًا. حساسية البنسلين تمنع استخدامه. لالتهاب الأذن الوسطى قد يرفع الطبيب الجرعة إلى 80–90 ملغ/كغ/يوم مقسمة على جرعتين." },
  { id: "augmentin", nameAr: "أوكمنتين", nameEn: "Augmentin", ingredient: "Amoxicillin + Clavulanic Acid", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [
      { label: "156 ملغ / 5 مل", mgPerMl: 25, perDay: 3 },
      { label: "228 ملغ / 5 مل", mgPerMl: 40, perDay: 2 },
      { label: "312 ملغ / 5 مل", mgPerMl: 50, perDay: 2 },
      { label: "457 ملغ / 5 مل", mgPerMl: 80, perDay: 2 },
      { label: "ES-600 ‏(642.9 ملغ / 5 مل)", mgPerMl: 120, perDay: 2, dose: { low: 90, typ: 90, high: 90 } }],
    rule: { kind: "mgkg-day", low: 25, typ: 40, high: 45, perDay: 2 },
    minMonths: 2, food: "with", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: أذن وسطى، جيوب، عضّات، أسنان، صدر.", caution: "الجرعة محسوبة على مكوّن الأموكسيسيلين، وعدد الجرعات يتبع التركيز المختار. تركيز ES-600 مخصص للجرعة العالية 90 ملغ/كغ/يوم (هاريت لين). يُعطى مع بداية الأكل. أكمل الكورس." },
  { id: "azithromycin", nameAr: "أزيثرومايسين (زيثروماكس/زيماكس)", nameEn: "Azithromycin (Zithromax/Zimax)", ingredient: "Azithromycin", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "200 ملغ / 5 مل", mgPerMl: 40 }],
    rule: { kind: "mgkg-dose", low: 10, typ: 10, high: 10, perDay: 1, maxDayMg: 500 },
    minMonths: 6, food: "any", rx: true, courseDays: [3], uses: "مضاد حيوي مرة واحدة يوميًا: صدر، لوز، أذن.", caution: "النظام المحسوب: 10 ملغ/كغ مرة يوميًا × 3 أيام (هاريت لين). يوجد نظام 5 أيام: 10 ملغ/كغ في اليوم الأول ثم 5 ملغ/كغ في الأيام 2–5 — اتبع ما كتبه الطبيب." },
  { id: "cefixime", nameAr: "سيفيكسيم (سوبراكس/سيفيكس)", nameEn: "Cefixime (Suprax)", ingredient: "Cefixime", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "100 ملغ / 5 مل", mgPerMl: 20 }],
    rule: { kind: "mgkg-dose", low: 8, typ: 8, high: 8, perDay: 1, maxDayMg: 400 },
    minMonths: 6, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: مسالك بولية، أذن، لوز.", caution: "مرة واحدة يوميًا. أكمل الكورس كاملًا." },
  { id: "cefdinir", nameAr: "سيفدينير (أومنيسف)", nameEn: "Cefdinir (Omnicef)", ingredient: "Cefdinir", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "125 ملغ / 5 مل", mgPerMl: 25 }, { label: "250 ملغ / 5 مل", mgPerMl: 50 }],
    rule: { kind: "mgkg-day", low: 14, typ: 14, high: 14, perDay: 2, maxDayMg: 600 },
    minMonths: 6, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: أذن وسطى، جيوب، صدر.", caution: "قد يلوّن البراز بلون مائل للحمرة مع الحديد — غير مقلق غالبًا. أكمل الكورس." },
  { id: "cefalexin", nameAr: "كيفلكس", nameEn: "Keflex", ingredient: "Cefalexin", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "250 ملغ / 5 مل", mgPerMl: 50 }],
    rule: { kind: "mgkg-day", low: 25, typ: 40, high: 50, perDay: 4 },
    minMonths: 1, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: جلد، لوز، مسالك.", caution: "يُعطى 4 مرات يوميًا. أكمل الكورس كاملًا." },
  { id: "cefpodoxime", nameAr: "سيفودوكس", nameEn: "Cefodox", ingredient: "Cefpodoxime", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "100 ملغ / 5 مل", mgPerMl: 20 }],
    rule: { kind: "mgkg-day", low: 10, typ: 10, high: 10, perDay: 2, maxDayMg: 400 },
    minMonths: 2, food: "with", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: صدر، أذن، مسالك.", caution: "يُعطى مع الطعام. أكمل الكورس كاملًا." },
  { id: "metronidazole", nameAr: "مترونيدازول (فلازول/أمريزول)", nameEn: "Metronidazole (Flazol/Amerizol)", ingredient: "Metronidazole", cats: ["antibiotics", "diarrhea"], formAr: "شراب",
    concentrations: [{ label: "200 ملغ / 5 مل", mgPerMl: 40 }],
    rule: { kind: "mgkg-day", low: 35, typ: 40, high: 50, perDay: 3 },
    minMonths: 2, food: "with", rx: true, courseDays: [5, 7, 10], uses: "للأميبا والجيارديا وبعض البكتيريا اللاهوائية. (شراب فلاجيل غير متوفر بالسعودية — هذه بدائله المحلية.)", caution: "النطاق حسب هاريت لين: الأميبا 35–50 ملغ/كغ/يوم لمدة 10 أيام، والالتهابات اللاهوائية 30–50. طعم معدني شائع. أكمل الكورس واتبع وصفة الطبيب." },
  { id: "cotrimoxazole", nameAr: "كوتريموكسازول (باكتريم/تريمول)", nameEn: "Co-trimoxazole (Bactrim/Trimol)", ingredient: "Trimethoprim + Sulfamethoxazole", cats: ["antibiotics", "diarrhea"], formAr: "شراب",
    concentrations: [{ label: "240 ملغ / 5 مل (الجرعة تُحسب على الترايميثوبريم: 40 ملغ / 5 مل)", mgPerMl: 8 }],
    rule: { kind: "mgkg-day", low: 8, typ: 8, high: 12, perDay: 2 },
    minMonths: 2, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: مسالك بولية وبعض إسهالات البكتيريا.", caution: "الجرعة محسوبة على مكوّن الترايميثوبريم (8 ملغ في كل 1 مل). اشرب سوائل كافية. توقف وراجع عند ظهور طفح." },

  // ---------- Antihistamines ----------
  { id: "cetirizine", nameAr: "سترزين (زيرتك)", nameEn: "Cetirizine (Zyrtec)", ingredient: "Cetirizine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "5 ملغ / 5 مل", mgPerMl: 1 }],
    rule: { kind: "band", bands: [
      { minMonths: 6, maxMonths: 23, doseText: "2.5 مل مرة واحدة يوميًا", doseMl: 2.5, perDay: 1 },
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل مرتين يوميًا (أو 5 مل مرة واحدة)", doseMl: 2.5, perDay: 2 },
      { minMonths: 72, doseText: "5 مل مرتين يوميًا (أو 10 مل مرة واحدة)", doseMl: 5, perDay: 2 } ] },
    minMonths: 6, food: "any", uses: "حساسية أنف وعين وشرى (أرتيكاريا).", caution: "قد يسبب نعاسًا خفيفًا عند بعض الأطفال." },
  { id: "loratadine", nameAr: "لوراتادين (كلاريتين/لورين)", nameEn: "Loratadine (Claritin/Lorin)", ingredient: "Loratadine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "5 ملغ / 5 مل", mgPerMl: 1 }],
    rule: { kind: "band", bands: [
      { maxKg: 30, doseText: "5 مل مرة واحدة يوميًا", doseMl: 5, perDay: 1 },
      { minKg: 30, doseText: "10 مل مرة واحدة يوميًا", doseMl: 10, perDay: 1 } ] },
    minMonths: 24, food: "any", uses: "حساسية أنف وشرى — لا يسبب النعاس غالبًا.", caution: "مرة واحدة يوميًا فقط." },
  { id: "desloratadine", nameAr: "ديسلوراتادين (إيريوس/نيورين)", nameEn: "Desloratadine (Aerius/Neorin)", ingredient: "Desloratadine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "2.5 ملغ / 5 مل", mgPerMl: 0.5 }],
    rule: { kind: "band", bands: [
      { minMonths: 12, maxMonths: 71, doseText: "2.5 مل مرة واحدة يوميًا", doseMl: 2.5, perDay: 1 },
      { minMonths: 72, doseText: "5 مل مرة واحدة يوميًا", doseMl: 5, perDay: 1 } ] },
    minMonths: 12, food: "any", uses: "حساسية أنف وشرى.", caution: "مرة واحدة يوميًا." },
  { id: "levocetirizine", nameAr: "ليفوسيتريزين (ليفوزال/إل-سيت)", nameEn: "Levocetirizine (Levozal/L-Cet)", ingredient: "Levocetirizine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "0.5 ملغ / 1 مل", mgPerMl: 0.5 }],
    rule: { kind: "band", bands: [
      { minMonths: 6, maxMonths: 71, doseText: "2.5 مل مرة واحدة يوميًا (المساء)", doseMl: 2.5, perDay: 1 },
      { minMonths: 72, doseText: "5 مل مرة واحدة يوميًا", doseMl: 5, perDay: 1 } ] },
    minMonths: 6, food: "any", uses: "حساسية أنف وشرى.", caution: "يُفضّل إعطاؤه مساءً؛ قد يسبب نعاسًا خفيفًا." },
  { id: "fenistil", nameAr: "فنستيل", nameEn: "Fenistil", ingredient: "Dimethindene", cats: ["antihistamine", "drops", "dry-cough"], formAr: "قطرات",
    rule: { kind: "drops", dropsPerMl: 20, mgPerMl: 1, mgPerKgDay: 0.1, perDay: 3, maxDropsDose: 20 },
    minMonths: 1, food: "any", uses: "حساسية ورشح وحكة.", caution: "قد يسبب نعاسًا أو تهيّجًا عند الرضّع. الجرعة: تقريبًا قطرتان لكل كغ من الوزن في اليوم مقسمة على 3 جرعات." },
  { id: "ketotifen", nameAr: "كيتونيل", nameEn: "Ketonil", ingredient: "Ketotifen", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "1 ملغ / 5 مل", mgPerMl: 0.2 }],
    rule: { kind: "mgkg-dose", low: 0.05, typ: 0.05, high: 0.05, perDay: 2, maxSingleMg: 1 },
    minMonths: 36, food: "with", uses: "وقاية من الربو التحسسي وحساسية مزمنة — مفعوله تدريجي.", caution: "ليس لعلاج نوبة الربو الحادة. قد يسبب نعاسًا في البداية." },
];

DRUGS.push(
  // ---------- Runny nose / congestion (Saudi products) ----------
  { id: "rhinofed", nameAr: "رينوفيد", nameEn: "Rhinofed", ingredient: "Triprolidine + Pseudoephedrine", cats: ["runny"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "5 مل كل 6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 72, food: "any", uses: "رشح واحتقان — من 6 سنوات. (بديل محلي لأكتيفيد/ترايفيد غير المتوفرة.)", caution: "قد يسبب نعاسًا أو أرقًا وخفقانًا. ممنوع تحت 6 سنوات." },
  { id: "lorinase", nameAr: "لورينيز", nameEn: "Lorinase", ingredient: "Loratadine + Pseudoephedrine", cats: ["runny"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 144, doseText: "10 مل مرة واحدة يوميًا", doseMl: 10, perDay: 1 } ] },
    minMonths: 144, food: "any", uses: "حساسية مع احتقان — من 12 سنة.", caution: "ممنوع تحت 12 سنة. قد يسبب أرقًا — يُعطى صباحًا." },

  // ---------- Cough ----------
  { id: "dextromethorphan", nameAr: "دكستروميثورفان (رومين/دكستروكوف)", nameEn: "Dextromethorphan (Romin/Dextrocough)", ingredient: "Dextromethorphan", cats: ["dry-cough"], formAr: "شراب",
    concentrations: [{ label: "15 ملغ / 5 مل", mgPerMl: 3 }],
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل كل 4–6 ساعات", doseMl: 2.5, perDay: 4 },
      { minMonths: 72, doseText: "5 مل كل 4–6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 24, food: "any", uses: "مثبط للكحة الجافة المزعجة، خاصة ليلًا.", caution: "لا يستخدم للكحة البلغمية. لا تجمعه مع أدوية تحتوي نفس المادة." },
  { id: "bromhexine", nameAr: "بروموهكسين (سولفكس)", nameEn: "Bromhexine (Solfex)", ingredient: "Bromhexine", cats: ["wet-cough"], formAr: "شراب",
    concentrations: [{ label: "4 ملغ / 5 مل", mgPerMl: 0.8 }],
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "مذيب للبلغم يسهّل خروجه.", caution: "شجّع الطفل على شرب السوائل معه." },
  { id: "ambroxol", nameAr: "أمبروكسول (ميوكوسولفان)", nameEn: "Ambroxol (Mucosolvan)", ingredient: "Ambroxol", cats: ["wet-cough"], formAr: "شراب",
    concentrations: [{ label: "30 ملغ / 5 مل (فورتي)", mgPerMl: 6 }],
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل مرتين إلى 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل مرتين إلى 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "مذيب وطارد للبلغم.", caution: "لا يجمع مع مثبطات الكحة القوية." },
  { id: "salbutamol", nameAr: "سالبيوتامول (بيوتالين)", nameEn: "Salbutamol (Butalin)", ingredient: "Salbutamol", cats: ["wheeze"], formAr: "شراب",
    concentrations: [{ label: "2 ملغ / 5 مل", mgPerMl: 0.4 }],
    rule: { kind: "mgkg-dose", low: 0.1, typ: 0.1, high: 0.15, perDay: 4 },
    minMonths: 18, food: "any", uses: "موسّع شعب عند الأزيز.", caution: "هاريت لين لا ينصح بالشكل الفموي أصلًا — البخاخ مع القمع (Spacer) أسرع وأدق وآثاره أقل. الرجفة والخفقان آثار شائعة مؤقتة." },

  // ---------- Cortisone ----------
  { id: "prednisolone", nameAr: "بريدنيزولون (بريدو/ريسبريد)", nameEn: "Prednisolone (Predo/Respred)", ingredient: "Prednisolone", cats: ["cortisone", "wheeze"], formAr: "شراب",
    concentrations: [{ label: "15 ملغ / 5 مل", mgPerMl: 3 }, { label: "5 ملغ / 5 مل", mgPerMl: 1 }],
    rule: { kind: "mgkg-dose", low: 1, typ: 2, high: 2, perDay: 1, maxSingleMg: 80 },
    minMonths: 1, food: "with", rx: true, uses: "كورتيزون: نوبات ربو وحساسية شديدة وحالات يحددها الطبيب.", caution: "بوصفة طبيب فقط وبالمدة التي حددها. لنوبات الربو: 2 ملغ/كغ/يوم حتى 80 ملغ/يوم (هاريت لين). لا توقفه فجأة بعد استخدام طويل." },

  // ---------- Colic / drops ----------
  { id: "simethicone", nameAr: "سيميثيكون قطرات (ديفلات/دنتينوكس)", nameEn: "Simethicone Drops (Deflat/Dentinox)", ingredient: "Simethicone", cats: ["drops", "colic"], formAr: "قطرات",
    rule: { kind: "band", bands: [
      { maxMonths: 23, doseText: "0.3 مل (20 ملغ) 4 مرات يوميًا", doseMl: 0.3, perDay: 4 },
      { minMonths: 24, doseText: "0.6 مل (40 ملغ) 4 مرات يوميًا", doseMl: 0.6, perDay: 4 } ] },
    minMonths: 0, food: "with", uses: "غازات ومغص الرضّع — بعد الرضعة.", caution: "آمن عادة؛ لا تتجاوز 12 جرعة يوميًا. ملاحظة: هاريت لين يذكر أن فعاليته لعلاج مغص الرضّع غير مثبتة علميًا." },
  { id: "gaviscon", nameAr: "غافيسكون", nameEn: "Gaviscon", ingredient: "Sodium Alginate + Potassium Bicarbonate", cats: ["colic"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 24, doseText: "5–10 مل بعد الأكل وعند النوم", doseMl: 10, perDay: 4 } ] },
    minMonths: 24, food: "with", uses: "ارتجاع وحموضة — يكوّن طبقة واقية فوق محتويات المعدة.", caution: "للرضّع توجد أكياس غافيسكون أطفال الخاصة بهم بجرعات حسب الوزن — اسأل الصيدلي." },

  // ---------- GI ----------
  { id: "duphalac", nameAr: "دوفالاك", nameEn: "Duphalac", ingredient: "Lactulose", cats: ["constipation"], formAr: "شراب",
    rule: { kind: "mlkg-day", low: 1.5, typ: 2, high: 3, perDay: 1, maxDayMl: 90 },
    minMonths: 0, food: "any", uses: "مليّن آمن للإمساك — مفعوله خلال 1–2 يوم.", caution: "الجرعة بالوزن حسب هاريت لين (1.5–3 مل/كغ/يوم، حد أقصى 90 مل/يوم) وتُعدَّل حسب الاستجابة. قد يسبب غازات في البداية." },
  { id: "glycerin-supp", nameAr: "تحاميل غليسرين (غلايسيلاكس)", nameEn: "Glycerin Suppositories (Glycelax)", ingredient: "Glycerin", cats: ["constipation"], formAr: "تحاميل",
    rule: { kind: "band", bands: [
      { maxMonths: 23, doseText: "تحميلة رضّع (700 ملغ) واحدة عند الحاجة", perDay: 1 },
      { minMonths: 24, doseText: "تحميلة أطفال (1400 ملغ) واحدة عند الحاجة", perDay: 1 } ] },
    minMonths: 0, food: "any", uses: "إمساك عارض — مفعول سريع.", caution: "للاستخدام العارض فقط؛ الإمساك المتكرر يحتاج تقييمًا." },
  { id: "pico", nameAr: "بيكو قطرات", nameEn: "Pico Drops", ingredient: "Sodium Picosulfate", cats: ["constipation", "drops"], formAr: "قطرات",
    rule: { kind: "band", bands: [
      { minMonths: 48, maxMonths: 119, doseText: "5–10 قطرات مساءً", perDay: 1 },
      { minMonths: 120, doseText: "10–20 قطرة مساءً", perDay: 1 } ] },
    minMonths: 48, food: "any", uses: "مليّن منبّه — من 4 سنوات. (نفس مادة بيكولاكس.)", caution: "يُعطى مساءً ومفعوله صباحًا. للاستخدام القصير." },
  { id: "movicol", nameAr: "موفيكول أطفال", nameEn: "Movicol Paediatric", ingredient: "Macrogol", cats: ["constipation"], formAr: "أكياس",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 83, doseText: "كيس واحد يوميًا (يُذاب في 62.5 مل ماء)", perDay: 1 },
      { minMonths: 84, doseText: "كيسان يوميًا", perDay: 1 } ] },
    minMonths: 24, food: "any", uses: "مليّن أسموزي للإمساك المزمن وانحشار البراز بنظام خاص.", caution: "انحشار البراز له نظام تصاعدي خاص — اتبع تعليمات الطبيب." },
  { id: "ondansetron", nameAr: "أوندانسيترون (أونداكس/كرومافينا)", nameEn: "Ondansetron (Ondax/Chromafina)", ingredient: "Ondansetron", cats: ["vomiting"], formAr: "شراب",
    concentrations: [{ label: "4 ملغ / 5 مل", mgPerMl: 0.8 }],
    rule: { kind: "band", bands: [
      { maxKg: 15, doseText: "2 ملغ (2.5 مل) جرعة واحدة", doseMl: 2.5, perDay: 1 },
      { minKg: 15, maxKg: 30, doseText: "4 ملغ (5 مل) جرعة واحدة", doseMl: 5, perDay: 1 },
      { minKg: 30, doseText: "8 ملغ (10 مل) جرعة واحدة", doseMl: 10, perDay: 1 } ] },
    minMonths: 6, food: "any", rx: true, uses: "مضاد تقيؤ قوي — جرعات حسب الوزن. (شراب زوفران غير متوفر — هذه بدائله المحلية.)", caution: "بوصفة طبيب. في النزلة المعوية غالبًا جرعة واحدة تكفي مع محلول الجفاف." },
  { id: "dompy", nameAr: "دومبي", nameEn: "Dompy", ingredient: "Domperidone", cats: ["vomiting"], formAr: "شراب",
    concentrations: [{ label: "1 ملغ / 1 مل", mgPerMl: 1 }],
    rule: { kind: "mgkg-dose", low: 0.25, typ: 0.25, high: 0.25, perDay: 3, maxDayMgKg: 1 },
    minMonths: 12, food: "before", rx: true, uses: "غثيان وتقيؤ وبطء تفريغ المعدة.", caution: "بوصفة طبيب وبأقصر مدة. تجنّبه مع بعض المضادات والفطريات — أخبر الطبيب بكل الأدوية." },

  // ---------- Herbal (Saudi-available) ----------
  { id: "prospan", nameAr: "بروسبان", nameEn: "Prospan", ingredient: "Ivy Leaf Extract", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 12, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 12, food: "any", uses: "شراب لبلاب للكحة البلغمية.", caution: "عشبي — لا يغني عن التقييم عند ضيق النفس أو حرارة مستمرة." },
  { id: "ezipan", nameAr: "إيزيبان", nameEn: "Ezypan", ingredient: "Ivy + Thyme", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب عشبي (لبلاب وزعتر) للكحة البلغمية.", caution: "عشبي — راجع الطبيب عند استمرار الكحة أكثر من أسبوع." },
  { id: "triopan", nameAr: "تريوبان", nameEn: "Triopan", ingredient: "Ivy + Thyme", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب عشبي (لبلاب وزعتر) للكحة.", caution: "عشبي — لا يغني عن التقييم الطبي عند الأزيز أو ضيق النفس." },
  { id: "dialmak", nameAr: "ديالماك", nameEn: "Dialmak", ingredient: "Ivy + Thyme + Licorice", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب عشبي للكحة البلغمية.", caution: "يحتوي عرقسوس — لا يستخدم مطوّلًا." },
  { id: "bronchicare", nameAr: "برونشيكير", nameEn: "Bronchicare", ingredient: "Ivy Leaf Extract", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب لبلاب للكحة البلغمية.", caution: "عشبي — راجع الطبيب عند استمرار الأعراض." },
  { id: "copan", nameAr: "كو-بان", nameEn: "Co-Pan", ingredient: "Herbal Cough Blend", cats: ["wet-cough", "dry-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب كحة عشبي للأطفال من سنتين.", caution: "عشبي — لا يغني عن التقييم الطبي عند تدهور الأعراض." },
);
