import { ai } from "../config/ai.js";

export async function generateAnswer(question, retrievedChunks) {
  
  const context = retrievedChunks
    .map(chunk => chunk.text)
    .join("\n\n");

  const prompt = `
You are a helpful AI assistant.

Answer ONLY using the provided context.

If the answer is not available, simply say:

"I don't have enough information."

Context:
${context}

Question:
${question}
`;

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL,
    contents: prompt
  });

  return response.text;
}