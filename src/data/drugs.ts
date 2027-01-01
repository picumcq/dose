// Pediatric dose data — DRAFT. Every rule below is a standard label / BNFc-style
// rule entered for clinical review by Dr. Sajjad before public release.
// Nothing here is copied from any existing app's database.

export interface Concentration { label: string; mgPerMl: number }

export type Rule =
  | { kind: "mgkg-dose"; low: number; typ: number; high: number; perDay: number; maxSingleMg?: number; maxDayMgKg?: number; maxDayMg?: number }
  | { kind: "mgkg-day"; low: number; typ: number; high: number; perDay: number; maxDayMg?: number }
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
  { id: "cold", label: "زكام مع حرارة", icon: "🤧" },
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
  { id: "bladder", label: "المثانة والتبول", icon: "🚻" },
  { id: "herbal", label: "شرابات عشبية", icon: "🌿" },
];

export const DRUGS: Drug[] = [
  // ---------- Fever & pain ----------
  { id: "adol-syrup", nameAr: "أدول شراب", nameEn: "Adol Syrup", ingredient: "Paracetamol", cats: ["fever"], formAr: "شراب",
    concentrations: [{ label: "120 ملغ / 5 مل", mgPerMl: 24 }],
    rule: { kind: "mgkg-dose", low: 10, typ: 15, high: 15, perDay: 4, maxDayMgKg: 60 },
    minMonths: 2, food: "any", uses: "خافض حرارة ومسكن ألم (تسنين، أذن، بعد التطعيم).", caution: "لا تتجاوز 4 جرعات في 24 ساعة، ولا تجمعه مع دواء آخر يحتوي باراسيتامول." },
  { id: "adol-drops", nameAr: "أدول قطرات", nameEn: "Adol Drops", ingredient: "Paracetamol", cats: ["fever", "drops"], formAr: "قطرات",
    concentrations: [{ label: "100 ملغ / 1 مل", mgPerMl: 100 }],
    rule: { kind: "mgkg-dose", low: 10, typ: 15, high: 15, perDay: 4, maxDayMgKg: 60 },
    minMonths: 2, food: "any", uses: "خافض حرارة ومسكن للرضّع.", caution: "انتبه: القطرات مركّزة — الجرعة بالمل صغيرة. لا تتجاوز 4 جرعات يوميًا." },
  { id: "apiretil", nameAr: "أبيرتيل", nameEn: "Apiretil", ingredient: "Paracetamol", cats: ["fever"], formAr: "قطرات",
    concentrations: [{ label: "100 ملغ / 1 مل", mgPerMl: 100 }],
    rule: { kind: "mgkg-dose", low: 10, typ: 15, high: 15, perDay: 4, maxDayMgKg: 60 },
    minMonths: 2, food: "any", uses: "خافض حرارة ومسكن للرضّع.", caution: "دواء مركّز — التزم بالجرعة المحسوبة بدقة. لا تتجاوز 4 جرعات يوميًا." },
  { id: "adol-supp", nameAr: "أدول تحاميل", nameEn: "Adol Suppositories", ingredient: "Paracetamol", cats: ["fever"], formAr: "تحاميل",
    rule: { kind: "supp", sizesMg: [125, 250], mgPerKg: 15, perDay: 4, maxDayMgKg: 60 },
    minMonths: 3, food: "any", uses: "خافض حرارة عند التقيؤ أو رفض الشراب.", caution: "لا تتجاوز 4 جرعات في 24 ساعة من كل أشكال الباراسيتامول مجتمعة." },
  { id: "brufen", nameAr: "بروفين", nameEn: "Brufen", ingredient: "Ibuprofen", cats: ["fever"], formAr: "شراب",
    concentrations: [{ label: "100 ملغ / 5 مل", mgPerMl: 20 }],
    rule: { kind: "mgkg-dose", low: 5, typ: 10, high: 10, perDay: 3, maxDayMgKg: 30 },
    minMonths: 3, food: "with", uses: "خافض حرارة ومسكن ومضاد التهاب.", caution: "يُعطى مع الأكل أو الحليب. تجنّبه عند الجفاف أو مشاكل الكلى أو الربو الحساس للمسكنات." },
  { id: "ponstan", nameAr: "بونستان", nameEn: "Ponstan", ingredient: "Mefenamic Acid", cats: ["fever"], formAr: "شراب",
    concentrations: [{ label: "50 ملغ / 5 مل", mgPerMl: 10 }],
    rule: { kind: "mgkg-day", low: 25, typ: 25, high: 25, perDay: 3 },
    minMonths: 6, food: "with", rx: true, uses: "مسكن وخافض حرارة قصير المدى.", caution: "لا يستخدم أكثر من 7 أيام. يُعطى مع الطعام." },
  { id: "voltaren-supp", nameAr: "فولتارين تحاميل", nameEn: "Voltaren Suppositories", ingredient: "Diclofenac", cats: ["fever"], formAr: "تحاميل",
    rule: { kind: "supp", sizesMg: [12.5, 25], mgPerKg: 1, perDay: 3, maxDayMgKg: 3 },
    minMonths: 12, food: "any", rx: true, uses: "مسكن وخافض حرارة قوي، غالبًا بعد العمليات أو عند فشل غيره.", caution: "بوصفة طبيب. لا يجمع مع مسكنات أخرى من نفس العائلة (بروفين/بونستان)." },

  // ---------- Antibiotics ----------
  { id: "amoxicillin", nameAr: "أموكسلين", nameEn: "Amoxicillin", ingredient: "Amoxicillin", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "125 ملغ / 5 مل", mgPerMl: 25 }, { label: "250 ملغ / 5 مل", mgPerMl: 50 }, { label: "400 ملغ / 5 مل", mgPerMl: 80 }],
    rule: { kind: "mgkg-day", low: 25, typ: 40, high: 50, perDay: 3 },
    minMonths: 1, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي واسع الاستخدام: أذن وسطى، جيوب، لوز، صدر، مسالك.", caution: "أكمل الكورس كاملًا. حساسية البنسلين تمنع استخدامه. لالتهاب الأذن الوسطى قد يرفع الطبيب الجرعة إلى 80–90 ملغ/كغ/يوم مقسمة على جرعتين." },
  { id: "augmentin", nameAr: "أوكمنتين", nameEn: "Augmentin", ingredient: "Amoxicillin + Clavulanic Acid", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "457 ملغ / 5 مل", mgPerMl: 80 }, { label: "250 ملغ / 5 مل", mgPerMl: 40 }, { label: "156 ملغ / 5 مل", mgPerMl: 25 }],
    rule: { kind: "mgkg-day", low: 25, typ: 40, high: 45, perDay: 2 },
    minMonths: 2, food: "with", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: أذن وسطى، جيوب، عضّات، أسنان، صدر.", caution: "الجرعة محسوبة على مكوّن الأموكسيسيلين. يُعطى مع بداية الأكل لتقليل اضطراب المعدة. أكمل الكورس." },
  { id: "azithromycin", nameAr: "أزثرومايسين", nameEn: "Azithromycin", ingredient: "Azithromycin", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "200 ملغ / 5 مل", mgPerMl: 40 }],
    rule: { kind: "mgkg-dose", low: 10, typ: 10, high: 10, perDay: 1, maxDayMg: 500 },
    minMonths: 6, food: "any", rx: true, courseDays: [3, 5], uses: "مضاد حيوي مرة واحدة يوميًا: صدر، لوز، أذن.", caution: "الكورس الشائع 3 أيام فقط (أو 5 بنظام مختلف يحدده الطبيب). لا توقفه مبكرًا." },
  { id: "cefixime", nameAr: "سفكس", nameEn: "Cefixime", ingredient: "Cefixime", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "100 ملغ / 5 مل", mgPerMl: 20 }],
    rule: { kind: "mgkg-dose", low: 8, typ: 8, high: 8, perDay: 1, maxDayMg: 400 },
    minMonths: 6, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: مسالك بولية، أذن، لوز.", caution: "مرة واحدة يوميًا. أكمل الكورس كاملًا." },
  { id: "cefdinir", nameAr: "سيفارين", nameEn: "Cefdinir", ingredient: "Cefdinir", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "125 ملغ / 5 مل", mgPerMl: 25 }, { label: "250 ملغ / 5 مل", mgPerMl: 50 }],
    rule: { kind: "mgkg-day", low: 14, typ: 14, high: 14, perDay: 2, maxDayMg: 600 },
    minMonths: 6, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: أذن وسطى، جيوب، صدر.", caution: "قد يلوّن البراز بلون مائل للحمرة مع الحديد — غير مقلق غالبًا. أكمل الكورس." },
  { id: "cefalexin", nameAr: "كفلكس", nameEn: "Cefalexin", ingredient: "Cefalexin", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "250 ملغ / 5 مل", mgPerMl: 50 }],
    rule: { kind: "mgkg-day", low: 25, typ: 40, high: 50, perDay: 4 },
    minMonths: 1, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: جلد، لوز، مسالك.", caution: "يُعطى 4 مرات يوميًا. أكمل الكورس كاملًا." },
  { id: "cefpodoxime", nameAr: "سيفودوكس", nameEn: "Cefpodoxime", ingredient: "Cefpodoxime", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "100 ملغ / 5 مل", mgPerMl: 20 }],
    rule: { kind: "mgkg-day", low: 10, typ: 10, high: 10, perDay: 2, maxDayMg: 400 },
    minMonths: 2, food: "with", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: صدر، أذن، مسالك.", caution: "يُعطى مع الطعام. أكمل الكورس كاملًا." },
  { id: "erythromycin", nameAr: "أرثرومايسين", nameEn: "Erythromycin", ingredient: "Erythromycin", cats: ["antibiotics"], formAr: "شراب",
    concentrations: [{ label: "250 ملغ / 5 مل", mgPerMl: 50 }],
    rule: { kind: "mgkg-day", low: 30, typ: 40, high: 50, perDay: 4 },
    minMonths: 1, food: "before", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي بديل عند حساسية البنسلين، وللسعال الديكي.", caution: "قد يسبب مغصًا وغثيانًا. أكمل الكورس كاملًا." },
  { id: "flagyl", nameAr: "فلاجيل", nameEn: "Flagyl", ingredient: "Metronidazole", cats: ["antibiotics", "diarrhea"], formAr: "شراب",
    concentrations: [{ label: "200 ملغ / 5 مل", mgPerMl: 40 }],
    rule: { kind: "mgkg-day", low: 22.5, typ: 22.5, high: 30, perDay: 3 },
    minMonths: 2, food: "with", rx: true, courseDays: [5, 7, 10], uses: "للأميبا والجيارديا وبعض البكتيريا اللاهوائية.", caution: "طعم معدني شائع. أكمل الكورس. جرعة الأميبا المعوية قد تختلف — اتبع وصفة الطبيب." },
  { id: "septrin", nameAr: "سبترين", nameEn: "Septrin", ingredient: "Trimethoprim + Sulfamethoxazole", cats: ["antibiotics", "diarrhea"], formAr: "شراب",
    concentrations: [{ label: "240 ملغ / 5 مل (الجرعة تُحسب على الترايميثوبريم: 40 ملغ / 5 مل)", mgPerMl: 8 }],
    rule: { kind: "mgkg-day", low: 6, typ: 8, high: 12, perDay: 2 },
    minMonths: 2, food: "any", rx: true, courseDays: [5, 7, 10], uses: "مضاد حيوي: مسالك بولية وبعض إسهالات البكتيريا.", caution: "الجرعة محسوبة على مكوّن الترايميثوبريم (8 ملغ في كل 1 مل من الشراب). اشرب سوائل كافية. توقف وراجع عند ظهور طفح." },

  // ---------- Antihistamines ----------
  { id: "cetirizine", nameAr: "سترزين", nameEn: "Cetirizine", ingredient: "Cetirizine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "5 ملغ / 5 مل", mgPerMl: 1 }],
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل مرتين يوميًا (أو 5 مل مرة واحدة)", doseMl: 2.5, perDay: 2 },
      { minMonths: 72, doseText: "5 مل مرتين يوميًا (أو 10 مل مرة واحدة)", doseMl: 5, perDay: 2 } ] },
    minMonths: 24, food: "any", uses: "حساسية أنف وعين وشرى (أرتيكاريا).", caution: "قد يسبب نعاسًا خفيفًا عند بعض الأطفال." },
  { id: "loratadine", nameAr: "لوراتادين", nameEn: "Loratadine", ingredient: "Loratadine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "5 ملغ / 5 مل", mgPerMl: 1 }],
    rule: { kind: "band", bands: [
      { maxKg: 30, doseText: "5 مل مرة واحدة يوميًا", doseMl: 5, perDay: 1 },
      { minKg: 30, doseText: "10 مل مرة واحدة يوميًا", doseMl: 10, perDay: 1 } ] },
    minMonths: 24, food: "any", uses: "حساسية أنف وشرى — لا يسبب النعاس غالبًا.", caution: "مرة واحدة يوميًا فقط." },
  { id: "desloratadine", nameAr: "ديسلوراتادين", nameEn: "Desloratadine", ingredient: "Desloratadine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "0.5 ملغ / 1 مل", mgPerMl: 0.5 }],
    rule: { kind: "band", bands: [
      { minMonths: 12, maxMonths: 71, doseText: "2.5 مل مرة واحدة يوميًا", doseMl: 2.5, perDay: 1 },
      { minMonths: 72, doseText: "5 مل مرة واحدة يوميًا", doseMl: 5, perDay: 1 } ] },
    minMonths: 12, food: "any", uses: "حساسية أنف وشرى.", caution: "مرة واحدة يوميًا." },
  { id: "levocetirizine", nameAr: "ليفوسيتريزين", nameEn: "Levocetirizine", ingredient: "Levocetirizine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "0.5 ملغ / 1 مل", mgPerMl: 0.5 }],
    rule: { kind: "band", bands: [
      { minMonths: 6, maxMonths: 71, doseText: "2.5 مل مرة واحدة يوميًا (المساء)", doseMl: 2.5, perDay: 1 },
      { minMonths: 72, doseText: "5 مل مرة واحدة يوميًا", doseMl: 5, perDay: 1 } ] },
    minMonths: 6, food: "any", uses: "حساسية أنف وشرى.", caution: "يُفضّل إعطاؤه مساءً؛ قد يسبب نعاسًا خفيفًا." },
  { id: "fenistil", nameAr: "فنستيل", nameEn: "Fenistil", ingredient: "Dimethindene", cats: ["antihistamine", "drops", "dry-cough"], formAr: "قطرات",
    rule: { kind: "drops", dropsPerMl: 20, mgPerMl: 1, mgPerKgDay: 0.1, perDay: 3, maxDropsDose: 20 },
    minMonths: 1, food: "any", uses: "حساسية ورشح وحكة.", caution: "قد يسبب نعاسًا أو تهيّجًا عند الرضّع. الجرعة: تقريبًا قطرتان لكل كغ من الوزن في اليوم مقسمة على 3 جرعات." },
  { id: "histadine", nameAr: "هستادين", nameEn: "Histadine", ingredient: "Chlorpheniramine", cats: ["antihistamine", "runny"], formAr: "شراب",
    concentrations: [{ label: "2 ملغ / 5 مل", mgPerMl: 0.4 }],
    rule: { kind: "mgkg-dose", low: 0.09, typ: 0.09, high: 0.09, perDay: 4, maxDayMgKg: 0.35 },
    minMonths: 12, food: "any", uses: "رشح وحساسية وعطاس.", caution: "يسبب النعاس غالبًا. لا يتجاوز 4 جرعات يوميًا." },
  { id: "allermine", nameAr: "أليرمين", nameEn: "Allermine", ingredient: "Diphenhydramine", cats: ["antihistamine", "runny", "wet-cough"], formAr: "شراب",
    concentrations: [{ label: "12.5 ملغ / 5 مل", mgPerMl: 2.5 }],
    rule: { kind: "mgkg-dose", low: 1, typ: 1.25, high: 1.25, perDay: 4, maxSingleMg: 25 },
    minMonths: 12, food: "any", uses: "حساسية وكحة ليلية.", caution: "يسبب نعاسًا واضحًا؛ وقد يسبب تهيّجًا عند بعض الأطفال. لا يستخدم كمهدئ للنوم." },
  { id: "priactin", nameAr: "برياكتين", nameEn: "Priactin", ingredient: "Cyproheptadine", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "2 ملغ / 5 مل", mgPerMl: 0.4 }],
    rule: { kind: "mgkg-day", low: 0.25, typ: 0.25, high: 0.25, perDay: 3 },
    minMonths: 24, food: "any", uses: "حساسية؛ ويفتح الشهية أحيانًا.", caution: "يسبب النعاس وزيادة الشهية. لا يستخدم لفتح الشهية إلا بنصيحة طبيب." },
  { id: "ketotifen", nameAr: "كيتوتيفين", nameEn: "Ketotifen", ingredient: "Ketotifen", cats: ["antihistamine"], formAr: "شراب",
    concentrations: [{ label: "1 ملغ / 5 مل", mgPerMl: 0.2 }],
    rule: { kind: "mgkg-dose", low: 0.05, typ: 0.05, high: 0.05, perDay: 2, maxSingleMg: 1 },
    minMonths: 36, food: "with", uses: "وقاية من الربو التحسسي وحساسية مزمنة — مفعوله تدريجي.", caution: "ليس لعلاج نوبة الربو الحادة. قد يسبب نعاسًا في البداية." },
];

DRUGS.push(
  // ---------- Cold combinations (age-band label dosing) ----------
  { id: "coldin", nameAr: "كولدين", nameEn: "Coldin", ingredient: "Paracetamol + Pseudoephedrine + Chlorpheniramine", cats: ["cold"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل كل 6 ساعات", doseMl: 2.5, perDay: 4 },
      { minMonths: 72, doseText: "5 مل كل 6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 24, food: "any", uses: "زكام مع حرارة واحتقان.", caution: "يحتوي باراسيتامول — لا تجمعه مع أدول/بنادول. قد يسبب أرقًا أو خفقانًا. لا يتجاوز 4 جرعات يوميًا." },
  { id: "123", nameAr: "١٢٣", nameEn: "1,2,3", ingredient: "Paracetamol + Pseudoephedrine + Chlorpheniramine", cats: ["cold", "runny"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "5 مل كل 6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 72, food: "any", uses: "زكام مع حرارة واحتقان — من 6 سنوات.", caution: "يحتوي باراسيتامول — لا تجمعه مع خافض آخر. ممنوع تحت 6 سنوات." },
  { id: "congestal", nameAr: "كونجستال", nameEn: "Congestal", ingredient: "Paracetamol + Pseudoephedrine + Chlorpheniramine + Dextromethorphan", cats: ["cold", "runny", "dry-cough"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "5 مل كل 6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 72, food: "any", uses: "زكام مع حرارة وكحة — من 6 سنوات.", caution: "يحتوي باراسيتامول ومثبط كحة — لا تجمعه مع أدوية مشابهة. ممنوع تحت 6 سنوات." },
  { id: "actifed", nameAr: "أكتيفيد", nameEn: "Actifed", ingredient: "Triprolidine + Pseudoephedrine", cats: ["runny"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "5 مل كل 6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 72, food: "any", uses: "رشح واحتقان — من 6 سنوات.", caution: "قد يسبب نعاسًا أو أرقًا. ممنوع تحت 6 سنوات." },
  { id: "trifed", nameAr: "ترايفيد", nameEn: "Trifed", ingredient: "Triprolidine + Pseudoephedrine + Guaifenesin", cats: ["runny", "wet-cough"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "5 مل كل 6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 72, food: "any", uses: "رشح واحتقان مع بلغم — من 6 سنوات.", caution: "ممنوع تحت 6 سنوات." },
  { id: "achee", nameAr: "أتشي", nameEn: "ACHEE", ingredient: "Guaifenesin + Chlorpheniramine + Phenylephrine", cats: ["runny", "wet-cough"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "5 مل كل 8 ساعات", doseMl: 5, perDay: 3 } ] },
    minMonths: 72, food: "any", uses: "رشح واحتقان مع بلغم — من 6 سنوات.", caution: "ممنوع تحت 6 سنوات. قد يسبب نعاسًا." },

  // ---------- Cough ----------
  { id: "dextromethorphan", nameAr: "دكستروميثورفان", nameEn: "Dextromethorphan", ingredient: "Dextromethorphan", cats: ["dry-cough"], formAr: "شراب",
    concentrations: [{ label: "15 ملغ / 5 مل", mgPerMl: 3 }],
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل كل 4–6 ساعات", doseMl: 2.5, perDay: 4 },
      { minMonths: 72, doseText: "5 مل كل 4–6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 24, food: "any", uses: "مثبط للكحة الجافة المزعجة، خاصة ليلًا.", caution: "لا يستخدم للكحة البلغمية. لا تجمعه مع أدوية تحتوي نفس المادة (مثل كونجستال)." },
  { id: "child-cough", nameAr: "تشايلد كوف", nameEn: "Child Cough", ingredient: "Dextromethorphan", cats: ["dry-cough"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل كل 4–6 ساعات", doseMl: 2.5, perDay: 4 },
      { minMonths: 72, doseText: "5 مل كل 4–6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 24, food: "any", uses: "مثبط للكحة الجافة.", caution: "لا يستخدم للكحة البلغمية." },
  { id: "salfodin", nameAr: "سالفودين", nameEn: "Salfodin", ingredient: "Bromhexine", cats: ["wet-cough"], formAr: "شراب",
    concentrations: [{ label: "4 ملغ / 5 مل", mgPerMl: 0.8 }],
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "مذيب للبلغم يسهّل خروجه.", caution: "شجّع الطفل على شرب السوائل معه." },
  { id: "ambroxol", nameAr: "أمبروكسول", nameEn: "Ambroxol", ingredient: "Ambroxol", cats: ["wet-cough"], formAr: "شراب",
    concentrations: [{ label: "15 ملغ / 5 مل", mgPerMl: 3 }],
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل مرتين إلى 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل مرتين إلى 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "مذيب وطارد للبلغم.", caution: "لا يجمع مع مثبطات الكحة القوية." },
  { id: "coryfin", nameAr: "كوريفين", nameEn: "Coryfin Mucolitico", ingredient: "Carbocisteine", cats: ["wet-cough"], formAr: "شراب",
    concentrations: [{ label: "100 ملغ / 5 مل", mgPerMl: 20 }],
    rule: { kind: "mgkg-day", low: 20, typ: 25, high: 30, perDay: 3 },
    minMonths: 24, food: "any", uses: "منظّم ومذيب للمخاط في الكحة البلغمية.", caution: "تجنّبه عند وجود قرحة معدة نشطة." },
  { id: "izilin", nameAr: "إيزيلين", nameEn: "Izilin", ingredient: "Diphenhydramine + Ammonium Chloride", cats: ["wet-cough"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل كل 4–6 ساعات", doseMl: 2.5, perDay: 4 },
      { minMonths: 72, doseText: "5 مل كل 4–6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 24, food: "any", uses: "طارد بلغم تقليدي للكحة.", caution: "يسبب النعاس غالبًا." },
  { id: "bronquium", nameAr: "برونكيوم", nameEn: "Bronquium", ingredient: "Guaifenesin + Theophylline", cats: ["wet-cough", "wheeze"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", rx: true, uses: "طارد بلغم وموسّع شعب — يحتوي ثيوفيلين.", caution: "بوصفة طبيب: الثيوفيلين هامشه ضيّق ويتداخل مع أدوية كثيرة. التزم بالجرعة تمامًا." },
  { id: "ascoril", nameAr: "أسكوريل", nameEn: "Ascoril", ingredient: "Salbutamol + Bromhexine + Guaifenesin", cats: ["wet-cough", "wheeze"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 },
      { minMonths: 72, doseText: "10 مل 3 مرات يوميًا", doseMl: 10, perDay: 3 } ] },
    minMonths: 24, food: "any", rx: true, uses: "كحة بلغمية مع ضيق شعب.", caution: "قد يسبب رجفة وخفقانًا مؤقتًا. الأزيز المتكرر يحتاج تقييم طبيب — البخاخات أدق من الشراب عادة." },
  { id: "salbutamol", nameAr: "سالبيوتامول", nameEn: "Salbutamol (Ventolin Syrup)", ingredient: "Salbutamol", cats: ["wheeze"], formAr: "شراب",
    concentrations: [{ label: "2 ملغ / 5 مل", mgPerMl: 0.4 }],
    rule: { kind: "mgkg-dose", low: 0.1, typ: 0.1, high: 0.15, perDay: 4 },
    minMonths: 18, food: "any", uses: "موسّع شعب عند الأزيز.", caution: "للأزيز: البخاخ مع القمع (Spacer) أسرع وأدق من الشراب. الرجفة والخفقان آثار شائعة مؤقتة." },
  { id: "tusiram", nameAr: "توسيرام", nameEn: "Tusiram", ingredient: "Codeine + Ephedrine + Phenylephrine + Chlorpheniramine", cats: ["dry-cough"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 144, doseText: "5 مل كل 6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 144, food: "any", rx: true, uses: "مثبط كحة قوي يحتوي كوديين — من 12 سنة فقط.", caution: "⚠️ الكوديين ممنوع تحت 12 سنة (خطر تثبيط التنفس). بوصفة طبيب فقط." },
  { id: "pulmocodin", nameAr: "بولموكودين", nameEn: "Pulmocodin", ingredient: "Codeine + Guaifenesin + Chlorpheniramine + Phenylephrine", cats: ["dry-cough", "wet-cough"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 144, doseText: "5 مل كل 6 ساعات", doseMl: 5, perDay: 4 } ] },
    minMonths: 144, food: "any", rx: true, uses: "مثبط كحة يحتوي كوديين — من 12 سنة فقط.", caution: "⚠️ الكوديين ممنوع تحت 12 سنة. بوصفة طبيب فقط." },

  // ---------- Cortisone ----------
  { id: "prednisolone", nameAr: "برزلون", nameEn: "Prednisolone", ingredient: "Prednisolone", cats: ["cortisone", "antihistamine", "wheeze"], formAr: "شراب",
    concentrations: [{ label: "15 ملغ / 5 مل", mgPerMl: 3 }],
    rule: { kind: "mgkg-dose", low: 1, typ: 1, high: 2, perDay: 1, maxSingleMg: 40 },
    minMonths: 1, food: "with", rx: true, uses: "كورتيزون: نوبات ربو وحساسية شديدة وحالات يحددها الطبيب.", caution: "بوصفة طبيب فقط وبالمدة التي حددها — لا توقفه فجأة بعد استخدام طويل." },
  { id: "dexon", nameAr: "دكسن", nameEn: "Dexon", ingredient: "Dexamethasone", cats: ["cortisone", "antihistamine", "wheeze"], formAr: "شراب",
    concentrations: [{ label: "0.5 ملغ / 5 مل", mgPerMl: 0.1 }],
    rule: { kind: "mgkg-dose", low: 0.15, typ: 0.15, high: 0.6, perDay: 1, maxSingleMg: 16 },
    minMonths: 6, food: "any", rx: true, uses: "كورتيزون قوي؛ جرعة الخناق (Croup) الشائعة 0.15–0.6 ملغ/كغ مرة واحدة.", caution: "بوصفة طبيب فقط. الجرعة والمدة تختلفان جدًا حسب الحالة." },
  { id: "phenadon", nameAr: "فينادون", nameEn: "Phenadon", ingredient: "Dexamethasone + Chlorpheniramine", cats: ["cortisone", "dry-cough"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 72, food: "any", rx: true, uses: "حساسية وكحة تحسسية — يحتوي كورتيزون.", caution: "بوصفة طبيب. ممنوع تحت 6 سنوات. لا يستخدم مطوّلًا." },

  // ---------- Drops extras ----------
  { id: "colicez", nameAr: "كوليك إيز", nameEn: "ColicEZ", ingredient: "Simethicone", cats: ["drops", "colic"], formAr: "قطرات",
    rule: { kind: "band", bands: [
      { maxMonths: 23, doseText: "0.3 مل (20 ملغ) 4 مرات يوميًا", doseMl: 0.3, perDay: 4 },
      { minMonths: 24, doseText: "0.6 مل (40 ملغ) 4 مرات يوميًا", doseMl: 0.6, perDay: 4 } ] },
    minMonths: 0, food: "with", uses: "غازات ومغص الرضّع — بعد الرضعة.", caution: "آمن عادة؛ لا تتجاوز 12 جرعة يوميًا." },
  { id: "degas", nameAr: "ديغاز", nameEn: "Degas", ingredient: "Simethicone", cats: ["drops", "colic"], formAr: "قطرات",
    rule: { kind: "band", bands: [
      { maxMonths: 23, doseText: "0.3 مل 4 مرات يوميًا", doseMl: 0.3, perDay: 4 },
      { minMonths: 24, doseText: "0.6 مل 4 مرات يوميًا", doseMl: 0.6, perDay: 4 } ] },
    minMonths: 0, food: "with", uses: "غازات ومغص الرضّع.", caution: "يُعطى بعد الرضعات وقبل النوم." },
  { id: "antispasmin", nameAr: "أنتي سبازمين", nameEn: "Anti-Spasmin", ingredient: "Homatropine Methylbromide", cats: ["drops", "colic"], formAr: "قطرات",
    rule: { kind: "band", bands: [
      { maxMonths: 5, doseText: "3–5 قطرات 3 مرات يوميًا", perDay: 3 },
      { minMonths: 6, maxMonths: 23, doseText: "5–10 قطرات 3 مرات يوميًا", perDay: 3 },
      { minMonths: 24, doseText: "10–15 قطرة 3 مرات يوميًا", perDay: 3 } ] },
    minMonths: 1, food: "before", rx: true, uses: "مضاد تقلصات لمغص شديد.", caution: "بوصفة طبيب. قد يسبب جفافًا واحمرار وجه — راجع الطبيب عندها." },
  { id: "spastal", nameAr: "سباستال", nameEn: "Spastal", ingredient: "Benzilate Methyl Bromide + Phenobarbital", cats: ["drops", "colic"], formAr: "قطرات",
    rule: { kind: "band", bands: [ { doseText: "حسب وصفة الطبيب فقط", perDay: 3 } ] },
    minMonths: 1, food: "before", rx: true, uses: "مضاد تقلصات قديم يحتوي فينوباربيتال.", caution: "⚠️ يحتوي فينوباربيتال (مهدئ) — لا يستخدم إلا بوصفة طبيب صريحة ولفترة قصيرة." },
  { id: "meclodine", nameAr: "ميكلودين", nameEn: "Meclodine", ingredient: "Metoclopramide", cats: ["drops", "vomiting"], formAr: "قطرات",
    concentrations: [{ label: "1 ملغ / 1 مل", mgPerMl: 1 }],
    rule: { kind: "mgkg-dose", low: 0.1, typ: 0.1, high: 0.15, perDay: 3, maxDayMgKg: 0.5 },
    minMonths: 12, food: "before", rx: true, uses: "غثيان وتقيؤ وارتجاع — حتى عمر سنة كما في النشرة.", caution: "بوصفة طبيب. حد أقصى 5 أيام. توقف عند ظهور حركات لا إرادية وراجع فورًا." },

  // ---------- GI ----------
  { id: "diastop", nameAr: "دياستوب", nameEn: "Diastop", ingredient: "Kaolin + Calcium Carbonate + Belladonna", cats: ["diarrhea"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "10 مل كل 4 ساعات عند الحاجة", doseMl: 10, perDay: 4 } ] },
    minMonths: 72, food: "any", uses: "إسهال بسيط — من 6 سنوات.", caution: "الأهم في الإسهال: محلول الجفاف. راجع الطبيب عند دم بالبراز أو جفاف أو حرارة عالية." },
  { id: "duphalac", nameAr: "دوفالاك", nameEn: "Duphalac", ingredient: "Lactulose", cats: ["constipation"], formAr: "شراب",
    concentrations: [{ label: "3.35 غ / 5 مل", mgPerMl: 670 }],
    rule: { kind: "band", bands: [
      { maxMonths: 11, doseText: "حتى 5 مل مرة واحدة يوميًا", doseMl: 5, perDay: 1 },
      { minMonths: 12, maxMonths: 83, doseText: "5–10 مل مرة واحدة يوميًا", doseMl: 10, perDay: 1 },
      { minMonths: 84, doseText: "10–15 مل مرة واحدة يوميًا", doseMl: 15, perDay: 1 } ] },
    minMonths: 0, food: "any", uses: "مليّن آمن للإمساك — مفعوله خلال 1–2 يوم.", caution: "عدّل الجرعة حسب الاستجابة. قد يسبب غازات في البداية." },
  { id: "glycerin-supp", nameAr: "تحاميل غليسرين", nameEn: "Glycerin Suppositories", ingredient: "Glycerin", cats: ["constipation"], formAr: "تحاميل",
    rule: { kind: "band", bands: [
      { maxMonths: 23, doseText: "تحميلة رضّع (1 غ) واحدة عند الحاجة", perDay: 1 },
      { minMonths: 24, doseText: "تحميلة أطفال (2 غ) واحدة عند الحاجة", perDay: 1 } ] },
    minMonths: 0, food: "any", uses: "إمساك عارض — مفعول سريع.", caution: "للاستخدام العارض فقط؛ الإمساك المتكرر يحتاج تقييمًا." },
  { id: "bisacodyl", nameAr: "بيساكوديل", nameEn: "Bisacodyl", ingredient: "Bisacodyl", cats: ["constipation"], formAr: "تحاميل",
    rule: { kind: "band", bands: [ { minMonths: 48, doseText: "تحميلة 5 ملغ واحدة يوميًا عند الحاجة", perDay: 1 } ] },
    minMonths: 48, food: "any", uses: "مليّن منبّه للإمساك — من 4 سنوات.", caution: "للاستخدام القصير فقط. قد يسبب مغصًا." },
  { id: "picolax", nameAr: "بيكولاكس", nameEn: "Picolax", ingredient: "Sodium Picosulfate", cats: ["constipation", "drops"], formAr: "قطرات",
    rule: { kind: "band", bands: [
      { minMonths: 48, maxMonths: 119, doseText: "5–10 قطرات مساءً", perDay: 1 },
      { minMonths: 120, doseText: "10–20 قطرة مساءً", perDay: 1 } ] },
    minMonths: 48, food: "any", uses: "مليّن منبّه — من 4 سنوات.", caution: "يُعطى مساءً ومفعوله صباحًا. للاستخدام القصير." },
  { id: "movicol", nameAr: "موفيكول أطفال", nameEn: "Movicol Paediatric", ingredient: "Macrogol", cats: ["constipation"], formAr: "أكياس",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 83, doseText: "كيس واحد يوميًا (يُذاب في 62.5 مل ماء)", perDay: 1 },
      { minMonths: 84, doseText: "كيسان يوميًا", perDay: 1 } ] },
    minMonths: 24, food: "any", uses: "مليّن أسموزي للإمساك المزمن وانحشار البراز بنظام خاص.", caution: "انحشار البراز له نظام تصاعدي خاص — اتبع تعليمات الطبيب." },
  { id: "fybogel", nameAr: "فايبوغل", nameEn: "Fybogel", ingredient: "Ispaghula Husk", cats: ["constipation"], formAr: "أكياس",
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "نصف كيس إلى كيس مرتين يوميًا مع كوب ماء كامل", perDay: 2 } ] },
    minMonths: 72, food: "any", uses: "ألياف طبيعية للإمساك — من 6 سنوات.", caution: "لازم يُشرب مع ماء كافٍ؛ لا يُعطى جافًا." },
  { id: "zofran", nameAr: "زوفران", nameEn: "Zofran", ingredient: "Ondansetron", cats: ["vomiting"], formAr: "شراب",
    concentrations: [{ label: "4 ملغ / 5 مل", mgPerMl: 0.8 }],
    rule: { kind: "band", bands: [
      { maxKg: 15, doseText: "2 ملغ (2.5 مل) جرعة واحدة", doseMl: 2.5, perDay: 3 },
      { minKg: 15, maxKg: 30, doseText: "4 ملغ (5 مل) جرعة واحدة", doseMl: 5, perDay: 3 },
      { minKg: 30, doseText: "8 ملغ (10 مل) جرعة واحدة", doseMl: 10, perDay: 3 } ] },
    minMonths: 6, food: "any", rx: true, uses: "مضاد تقيؤ قوي — جرعات حسب الوزن (نزلات معوية/بعد عمليات/علاج كيماوي بنظام الطبيب).", caution: "بوصفة طبيب. في النزلة المعوية غالبًا جرعة واحدة تكفي مع محلول الجفاف." },
  { id: "dompy", nameAr: "دومبي", nameEn: "Dompy", ingredient: "Domperidone", cats: ["vomiting"], formAr: "شراب",
    concentrations: [{ label: "1 ملغ / 1 مل", mgPerMl: 1 }],
    rule: { kind: "mgkg-dose", low: 0.25, typ: 0.25, high: 0.25, perDay: 3, maxDayMgKg: 1 },
    minMonths: 12, food: "before", rx: true, uses: "غثيان وتقيؤ وبطء تفريغ المعدة.", caution: "بوصفة طبيب وبأقصر مدة. تجنّبه مع بعض المضادات والفطريات — أخبر الطبيب بكل الأدوية." },
  { id: "plasil", nameAr: "بلاسيل", nameEn: "Plasil", ingredient: "Metoclopramide", cats: ["vomiting"], formAr: "شراب",
    concentrations: [{ label: "5 ملغ / 5 مل", mgPerMl: 1 }],
    rule: { kind: "mgkg-dose", low: 0.1, typ: 0.1, high: 0.15, perDay: 3, maxDayMgKg: 0.5 },
    minMonths: 12, food: "before", rx: true, uses: "غثيان وتقيؤ.", caution: "بوصفة طبيب. حد أقصى 5 أيام. توقف عند حركات لا إرادية وراجع فورًا." },
  { id: "gaviscon", nameAr: "غافيسكون", nameEn: "Gaviscon", ingredient: "Sodium Alginate + Potassium Bicarbonate", cats: ["colic"], formAr: "شراب",
    rule: { kind: "band", bands: [ { minMonths: 24, doseText: "5–10 مل بعد الأكل وعند النوم", doseMl: 10, perDay: 4 } ] },
    minMonths: 24, food: "with", uses: "ارتجاع وحموضة — يكوّن طبقة واقية فوق محتويات المعدة.", caution: "للرضّع توجد أكياس غافيسكون الخاصة بهم بجرعات حسب الوزن — اسأل الصيدلي." },
  { id: "buscopan", nameAr: "بوسكوبان", nameEn: "Buscopan", ingredient: "Hyoscine Butylbromide", cats: ["colic"], formAr: "شراب",
    concentrations: [{ label: "5 ملغ / 5 مل", mgPerMl: 1 }],
    rule: { kind: "band", bands: [ { minMonths: 72, doseText: "10 مل (10 ملغ) 3 مرات يوميًا", doseMl: 10, perDay: 3 } ] },
    minMonths: 72, food: "any", rx: true, uses: "مضاد تقلصات لآلام البطن التشنجية — من 6 سنوات.", caution: "ألم البطن الشديد أو المتكرر يحتاج تقييم طبيب قبل المسكنات." },
  { id: "acilox", nameAr: "أسيلوكس بلس", nameEn: "Acilox Plus", ingredient: "Aluminium Hydroxide + Magnesium + Simethicone", cats: ["colic"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5–5 مل 3–4 مرات يوميًا", doseMl: 5, perDay: 4 },
      { minMonths: 72, doseText: "5–10 مل 3–4 مرات يوميًا", doseMl: 10, perDay: 4 } ] },
    minMonths: 24, food: "with", uses: "حموضة وغازات وعسر هضم.", caution: "يفصل بساعتين عن الأدوية الأخرى لأنه يقلل امتصاصها." },
  { id: "ditropan", nameAr: "ديترونين", nameEn: "Ditronin (Ditropan)", ingredient: "Oxybutynin", cats: ["bladder"], formAr: "شراب",
    concentrations: [{ label: "2.5 ملغ / 5 مل", mgPerMl: 0.5 }],
    rule: { kind: "band", bands: [ { minMonths: 60, doseText: "5 مل (2.5 ملغ) مرتين إلى 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 60, food: "any", rx: true, uses: "فرط نشاط المثانة وسلس نهاري — من 5 سنوات.", caution: "بوصفة طبيب. قد يسبب جفاف فم وإمساكًا." },

  // ---------- Herbal ----------
  { id: "prospan", nameAr: "بروسبان", nameEn: "Prospan", ingredient: "Ivy Leaf Extract", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 12, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 12, food: "any", uses: "شراب لبلاب للكحة البلغمية.", caution: "عشبي — لا يغني عن التقييم عند ضيق النفس أو حرارة مستمرة." },
  { id: "ezipan", nameAr: "إيزيبان", nameEn: "Ezipan", ingredient: "Ivy + Thyme", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب عشبي (لبلاب وزعتر) للكحة البلغمية.", caution: "عشبي — راجع الطبيب عند استمرار الكحة أكثر من أسبوع." },
  { id: "liblab", nameAr: "ليب لاب", nameEn: "LibLab", ingredient: "Ivy + Thyme", cats: ["wet-cough", "dry-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب عشبي للكحة.", caution: "عشبي — لا يغني عن التقييم الطبي عند الأزيز أو ضيق النفس." },
  { id: "ivypect", nameAr: "آيفيبكت", nameEn: "Ivypect", ingredient: "Ivy + Honey", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب لبلاب وعسل للكحة.", caution: "يحتوي عسلًا — ممنوع تحت عمر سنة أصلًا، وهذا المنتج من سنتين." },
  { id: "koflet", nameAr: "كوفليت", nameEn: "Koflet", ingredient: "Honey + Basil + Licorice", cats: ["dry-cough", "wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب عشبي ملطّف للكحة.", caution: "يحتوي عسلًا وسكريات — تنبّه عند مرضى السكري." },
  { id: "zecuf", nameAr: "زيكوف", nameEn: "Zecuf", ingredient: "Herbal Blend (8 herbs)", cats: ["dry-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب أعشاب للكحة الجافة.", caution: "عشبي — راجع الطبيب عند استمرار الأعراض." },
  { id: "dilamuc", nameAr: "ديلاموك", nameEn: "Dilamuc", ingredient: "Ivy + Thyme + Licorice", cats: ["wet-cough", "herbal"], formAr: "شراب",
    rule: { kind: "band", bands: [
      { minMonths: 24, maxMonths: 71, doseText: "2.5 مل 3 مرات يوميًا", doseMl: 2.5, perDay: 3 },
      { minMonths: 72, doseText: "5 مل 3 مرات يوميًا", doseMl: 5, perDay: 3 } ] },
    minMonths: 24, food: "any", uses: "شراب عشبي للكحة البلغمية.", caution: "يحتوي عرقسوس — لا يستخدم مطوّلًا." },
  { id: "pelargos", nameAr: "بيلارجوس", nameEn: "Pelargos", ingredient: "Pelargonium Sidoides", cats: ["runny", "herbal"], formAr: "قطرات",
    rule: { kind: "band", bands: [
      { minMonths: 12, maxMonths: 71, doseText: "10 قطرات 3 مرات يوميًا", perDay: 3 },
      { minMonths: 72, doseText: "20 قطرة 3 مرات يوميًا", perDay: 3 } ] },
    minMonths: 12, food: "before", uses: "مستخلص بيلارجونيوم لنزلات البرد.", caution: "عشبي — نادرًا ما يسبب اضطراب معدة." },
);
