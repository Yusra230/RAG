import { paragraphChunker } from "./chunkers/paragraphChunker.js";
import { loadText } from "./loaders/textLoader.js";
import { cleanText } from "./preprocessors/cleanText.js";

async function main() {
  const rawText  = await loadText("./data/handbook.txt");
  const cleanedText = cleanText(rawText);
  const chunks = paragraphChunker(cleanedText);
  console.log(cleanedText);

}

main();