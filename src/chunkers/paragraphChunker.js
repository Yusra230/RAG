// src/chunkers/paragraphChunker.js

export function paragraphChunker(text) {
    const chunks = text
        .split("\n\n")          // Split by blank line
        .map(chunk => chunk.trim())
        .filter(chunk => chunk.length > 0);

    return chunks;
}