import fs from "node:fs/promises";
import path from "node:path";
import { makeDeck } from "./build.mjs";

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, Buffer.from(await blob.arrayBuffer()));
}

async function main() {
  const deck = makeDeck();
  await fs.mkdir("scratch/previews", { recursive: true });
  await fs.mkdir("scratch/layout", { recursive: true });

  for (const [index, slide] of deck.slides.items.entries()) {
    const n = String(index + 1).padStart(2, "0");
    const png = await deck.export({ slide, format: "png" });
    await writeBlob(path.join("scratch", "previews", `slide-${n}.png`), png);
    const layout = await deck.export({ slide, format: "layout" });
    await writeBlob(path.join("scratch", "layout", `slide-${n}.layout.json`), layout);
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        slides: deck.slides.items.length,
        previews: "scratch/previews",
        layouts: "scratch/layout",
      },
      null,
      2,
    ),
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
