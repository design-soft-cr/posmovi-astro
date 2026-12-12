export type Vocabulary = readonly (readonly [string, string])[];

/** Adaptación regional de una sección. Sin ella, cada sección conserva su texto de Costa Rica. */
export type SectionAdapt = {
  vocabulary?: Vocabulary;
  heading?: readonly [string, string];
  /** Nombre usado en las etiquetas accesibles del carrusel. */
  name?: string;
  appStoreUrl?: string;
  /** Reemplazos por posición de la diapositiva; ganan sobre el vocabulario. */
  slides?: Record<number, Record<string, string>>;
};

// Campos que no son texto visible y no deben traducirse.
const fixedKeys = new Set(["image", "video", "type", "position", "href", "showStores"]);

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export const applyVocabulary = (text: string, vocabulary: Vocabulary = []) =>
  vocabulary.reduce(
    (result, [from, to]) => result.replaceAll(from, to).replaceAll(capitalize(from), capitalize(to)),
    text
  );

export const adaptSlides = <T extends object>(slides: T[], adapt?: SectionAdapt): T[] => {
  if (!adapt) return slides;

  return slides.map((slide, index) => ({
    ...(Object.fromEntries(
      Object.entries(slide).map(([key, value]) => [
        key,
        typeof value === "string" && !fixedKeys.has(key) ? applyVocabulary(value, adapt.vocabulary) : value
      ])
    ) as T),
    ...adapt.slides?.[index]
  }));
};

/** Adapta el texto visible de las tarjetas sin alterar recursos ni enlaces. */
export const adaptHomeSlides = <T extends object>(slides: T[], adapt: (text: string) => string): T[] =>
  slides.map((slide) => Object.fromEntries(
    Object.entries(slide).map(([key, value]) => [key, typeof value === "string" && !fixedKeys.has(key) ? adapt(value) : value])
  ) as T);
