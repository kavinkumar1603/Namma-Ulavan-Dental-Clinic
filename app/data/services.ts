export type ServiceKey =
  | "preventive-care"
  | "restorative-care"
  | "implant-cosmetic-care";

export type ServiceCatalogItem = { key: ServiceKey; title: string; desc: string; treatments: readonly string[] };

export const SERVICE_CATALOG: readonly ServiceCatalogItem[] = [
  { key: "preventive-care", title: "Routine & Preventive Care", desc: "Keep your smile healthy with regular dental care for adults and children.", treatments: ["Dental consultations", "Digital dental X-rays", "Teeth cleaning and polishing", "Fillings", "Pediatric dentistry"] },
  { key: "restorative-care", title: "Restorative & Surgical Care", desc: "Treatment to restore comfort, function, and confidence in your smile.", treatments: ["Root canal treatment (RCT)", "Crowns and bridges", "Dentures", "Wisdom tooth removal", "Gum treatment", "Dental trauma care"] },
  { key: "implant-cosmetic-care", title: "Implant & Cosmetic Care", desc: "Modern options to replace teeth and help you achieve the smile you want.", treatments: ["Dental implants", "Braces and clear aligners", "Teeth whitening", "Smile designing"] },
] as const;
