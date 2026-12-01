import { LOCAL_FEED_URL } from "../config.js";
import { loadJson } from "./jsonLoader.js";

export const getFeedRequirements = () => loadJson(LOCAL_FEED_URL);

export async function getRequirementById(id) {
  const all = await getFeedRequirements();
  return all.find((r) => r.id === id) || null;
}
