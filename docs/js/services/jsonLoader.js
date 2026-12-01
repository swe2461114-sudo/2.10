const cache = new Map();

// JSON файлыг нэг удаа ачаалж cache-д хадгална
export async function loadJson(url) {
  if (cache.has(url)) return cache.get(url);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to load ${url}`);
  const data = await response.json();
  cache.set(url, data);
  return data;
}

export async function loadText(url) {
  if (cache.has(url)) return cache.get(url);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to load ${url}`);
  const text = await response.text();
  cache.set(url, text);
  return text;
}
