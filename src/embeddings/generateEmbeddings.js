// src/embeddings/generateEmbeddings.js

import { ai } from "../config/ai.js";

export async function generateEmbeddings(chunks) {

    const results = [];

    for (const chunk of chunks) {

        const response = await ai.models.embedContent({
            model: "gemini-embedding-001",
            contents: chunk
        });

        results.push({
            text: chunk,
            embedding: response.embeddings[0].values
        });

    }

    return results;
}