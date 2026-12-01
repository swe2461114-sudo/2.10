// breeds.json-оос утга авах жижиг туслах функцүүд
export const getBreedCode = (b) => b.code;
export const getBreedName = (b, lang) => b.name[lang] ?? b.name.en;
export const getSheepUnit = (b) => {
  const v = b.biology?.["Sheep unit coefficient"];
  return typeof v === "number" ? v : null;
};
