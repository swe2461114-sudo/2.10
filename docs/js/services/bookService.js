import { LOCAL_BOOKS_URL } from "../config.js";
import { loadJson } from "./jsonLoader.js";

export const getBooks = () => loadJson(LOCAL_BOOKS_URL);
