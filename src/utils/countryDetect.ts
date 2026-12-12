// Función autónoma: también se serializa en el head de la portada raíz.
export function detectCountry(timeZone: string, languages: readonly string[]): "" | "pa" | "mx" | "co" | "pe" | "ve" | "sv" | "ar" | null {
  const zones: Record<string, "" | "pa" | "mx" | "co" | "pe" | "ve" | "sv" | "ar"> = {
    "America/Costa_Rica": "", "America/Panama": "pa", "America/Bogota": "co", "America/Lima": "pe", "America/Caracas": "ve", "America/El_Salvador": "sv",
    "America/Buenos_Aires": "ar", "America/Cordoba": "ar", "America/Mendoza": "ar",
    "America/Salta": "ar", "America/Jujuy": "ar", "America/Rosario": "ar",
    "America/Catamarca": "ar", "America/Argentina/ComodRivadavia": "ar",
    "America/Mexico_City": "mx", "America/Cancun": "mx", "America/Merida": "mx",
    "America/Monterrey": "mx", "America/Matamoros": "mx", "America/Chihuahua": "mx",
    "America/Ciudad_Juarez": "mx", "America/Ojinaga": "mx", "America/Mazatlan": "mx",
    "America/Hermosillo": "mx", "America/Tijuana": "mx", "America/Bahia_Banderas": "mx"
  };
  if (timeZone.startsWith("America/Argentina/")) return "ar";
  if (Object.prototype.hasOwnProperty.call(zones, timeZone)) return zones[timeZone];
  const regions: Record<string, "" | "pa" | "mx" | "co" | "pe" | "ve" | "sv" | "ar"> = { cr: "", pa: "pa", mx: "mx", co: "co", pe: "pe", ve: "ve", sv: "sv", ar: "ar" };
  let result: "" | "pa" | "mx" | "co" | "pe" | "ve" | "sv" | "ar" | null = null;
  for (const language of languages) {
    const match = /^es-(cr|pa|mx|co|pe|ve|sv|ar)(?:-|$)/i.exec(language);
    if (!match) continue;
    const country = regions[match[1].toLowerCase()];
    if (result !== null && result !== country) return null;
    result = country;
  }
  return result;
}
