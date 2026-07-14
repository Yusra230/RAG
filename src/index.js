import { paragraphChunker } from "./chunkers/paragraphChunker.js";
import { generateEmbedding } from "./embeddings/generateEmbedding.js";
import { generateEmbeddings } from "./embeddings/generateEmbeddings.js";
import { generateAnswer } from "./LLM/generateAnswer.js";
import { loadText } from "./loaders/textLoader.js";
import { cleanText } from "./preprocessors/cleanText.js";
import { searchSimilarChunks } from "./retriever/searchSimilarChunks.js";

async function main() {
  const rawText = await loadText("./data/handbook.txt");

  const cleanedText = cleanText(rawText);

  const chunks = paragraphChunker(cleanedText);

  const embeddings = await generateEmbeddings(chunks);
  console.log(embeddings);

  const question = "Can employees work from home?";

  const questionEmbedding = await generateEmbedding(question);

  const searchResults = searchSimilarChunks(questionEmbedding, embeddings, 2);
  // console.log(searchResults);

  const answer = await generateAnswer(
    question,
    searchResults
  );

  console.log(answer);
}

main();