import { loadText } from "./loaders/textLoader.js";
import { cleanText } from "./preprocessors/cleanText.js";

async function main() {
  const rawText  = await loadText("./data/handbook.txt");
  const cleanedText = cleanText(rawText);

  console.log(cleanedText);

}

main();