export function cleanText(text) {
    return text
        .replace(/\r\n/g, "\n")       // Windows → Unix line endings
        .replace(/\t/g, " ")          // Replace tabs with spaces
        .replace(/ +/g, " ")          // Multiple spaces → single space
        .replace(/\n{3,}/g, "\n\n")   // 3+ newlines → 2 newlines
        .trim();                      // Remove leading/trailing whitespace
}