import { generateEmbedding } from "./generateEmbedding.js";

export async function generateEmbeddings(chunks) {

    const results = [];

    for (const chunk of chunks) {

        const embedding = await generateEmbedding(chunk);

        results.push({
            text: chunk,
            embedding
        });

    }

    return results;
}