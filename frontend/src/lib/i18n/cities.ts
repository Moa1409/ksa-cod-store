import type { Locale } from "@/lib/i18n/locale";

const EN: Record<string, string> = {
  "Fès": "Fez",
  Tanger: "Tangier",
  "Meknès": "Meknes",
  "Kénitra": "Kenitra",
  "Tétouan": "Tetouan",
  "Béni Mellal": "Beni Mellal",
  "Khémisset": "Khemisset",
  "Al Hoceïma": "Al Hoceima",
  "Laâyoune": "Laayoune",
};

const AR: Record<string, string> = {
  Casablanca: "الدار البيضاء",
  Rabat: "الرباط",
  "Salé": "سلا",
  Marrakech: "مراكش",
  "Fès": "فاس",
  Tanger: "طنجة",
  Agadir: "أكادير",
  "Meknès": "مكناس",
  Oujda: "وجدة",
  "Kénitra": "القنيطرة",
  "Tétouan": "تطوان",
  Mohammedia: "المحمدية",
  "El Jadida": "الجديدة",
  Nador: "الناظور",
  Safi: "آسفي",
  Khouribga: "خريبكة",
  "Béni Mellal": "بني ملال",
  Taza: "تازة",
  Larache: "العرائش",
  Settat: "سطات",
  Berrechid: "برشيد",
  "Khémisset": "الخميسات",
  Guelmim: "كلميم",
  Errachidia: "الراشيدية",
  Ouarzazate: "ورزازات",
  Essaouira: "الصويرة",
  "Al Hoceïma": "الحسيمة",
  "Laâyoune": "العيون",
  Dakhla: "الداخلة",
  Ifrane: "إفران",
  Chefchaouen: "شفشاون",
};

/** Display name only. Checkout still submits the original city name. */
export function cityLabel(locale: Locale, city: string): string {
  if (locale === "ar") return AR[city] ?? city;
  if (locale === "en") return EN[city] ?? city;
  return city;
}
