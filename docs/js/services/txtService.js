import { LOCAL_TXT_URL } from "../config.js";
import { loadJson } from "./jsonLoader.js";

export async function getTxt(lang) {
  const all = await loadJson(LOCAL_TXT_URL);
  return all[lang] || all.en;
}
