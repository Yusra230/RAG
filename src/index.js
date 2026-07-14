import { paragraphChunker } from "./chunkers/paragraphChunker.js";
import { generateEmbeddings } from "./embeddings/generateEmbeddings.js";
import { loadText } from "./loaders/textLoader.js";
import { cleanText } from "./preprocessors/cleanText.js";

async function main() {
  const rawText  = await loadText("./data/handbook.txt");
  const cleanedText = cleanText(rawText);
  const chunks = paragraphChunker(cleanedText);
  const embeddings = await generateEmbeddings(chunks);
  console.log(embeddings);
  console.log(embeddings.length);
  console.log(embeddings[0].embedding.length);
  console.log(typeof embeddings[0].embedding[0]);
  console.log(Array.isArray(embeddings[0].embedding));

}

main();