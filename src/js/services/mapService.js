import { LOCAL_PROVINCES_URL, LOCAL_MAP_SVG_URL } from "../config.js";
import { loadJson, loadText } from "./jsonLoader.js";

export const getProvinces = () => loadJson(LOCAL_PROVINCES_URL);
export const loadMapSvg = () => loadText(LOCAL_MAP_SVG_URL);

// Аймагт холбогдох үүлдрүүдийг breeds-ээс сонгоно
export function getBreedsByProvince(provinces, breeds, provinceId) {
  const province = provinces.find((p) => p.id === provinceId);
  if (!province) return [];
  return province.breeds.map((code) => breeds.find((b) => b.code === code)).filter(Boolean);
}
