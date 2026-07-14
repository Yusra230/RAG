import { cosineSimilarity } from "../utils/cosineSimilarity.js";

export function searchSimilarChunks(
    questionEmbedding,
    documents,
    topK = 3
) {

    const results = documents.map(document => ({

        ...document,

        similarity: cosineSimilarity(
            questionEmbedding,
            document.embedding
        )

    }));


    results.sort(
        (a, b) => b.similarity - a.similarity
    );

    return results.slice(0, topK);

}