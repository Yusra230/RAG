// src/loaders/textLoader.js

import fs from "fs/promises";

export async function loadText(filePath) {
  const text = await fs.readFile(filePath, "utf-8");

  return text;
}