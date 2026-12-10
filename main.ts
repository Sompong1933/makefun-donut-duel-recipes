// Donut Duel entry: Brown-Butter Miso Donuts.
// Writes the complete beginner-proof recipe to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Brown-Butter Miso Donuts

Dough (makes 12): 500 g bread flour, 7 g instant yeast, 50 g sugar, 8 g salt, 1 large egg, 240 ml warm milk (35 C), 40 g soft butter. Stir flour, yeast, sugar and salt; add egg and milk and knead 8 minutes until smooth and elastic. Work in the butter and knead 3 minutes more. Cover and proof 60 minutes until doubled. Roll 1.5 cm thick, cut 8 cm rings with a 3 cm hole, proof 25 minutes more. Fry at 175 C for 60 seconds a side until deep golden. Drain on a rack.

Miso glaze: melt 60 g butter over medium heat for 3-4 minutes until amber and nutty; whisk in 30 g white miso, 120 g icing sugar and 2 tbsp milk until glossy. Dip warm donuts and scatter 1 tbsp toasted sesame seeds.

Tips: fry one test donut first and adjust the heat before the batch. Keep oil at 170-175 C so donuts fry light, never greasy. A slow spring-back when poked means the proof is ready. Glaze while warm so it sets shiny.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
