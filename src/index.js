import { loadText } from "./loaders/textLoader.js";

async function main() {
  const document = await loadText("./data/handbook.txt");

  console.log(document);
}

main();