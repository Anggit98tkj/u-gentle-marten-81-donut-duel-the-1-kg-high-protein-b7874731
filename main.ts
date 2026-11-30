// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR env var, default /output).
import * as fs from "node:fs";
import * as path from "node:path";

const RECIPE = `THE 1 KG CLOUD DONUT: pillowy, golden, never greasy.

DOUGH: high-protein flour 1000g, instant yeast 11g, sugar 100g, salt 12g, eggs 2 large (100g), warm milk 420ml, soft butter 80g, vanilla 2 tsp.

1 KNEAD: Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 10 min. Rest 10 min, add butter, knead 8 min until smooth and stretchy.
2 PROOF: Cover, proof 60-90 min at 28C until doubled. Roll 1.5cm thick, cut 8cm rings, proof 30-40 min at 30C until puffy.
3 FRY: Fry at 175C, 60-90 sec a side, until deep golden. Drain on a wire rack.

TOPPINGS: (1) Vanilla glaze: 150g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip while warm. (2) Chocolate crunch: melt 120g dark chocolate + 60ml cream, dip, add toasted hazelnuts.

TIPS: (1) Not greasy: hold oil at 175C with a thermometer, fry 3-4 at a time; cold oil soaks in, hot oil burns. (2) Rise fully: proof until doubled; the poke test should spring back slowly. (3) Stay soft: never over-fry, glaze while warm, store airtight once cool.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars to ${path.join(outDir, "entry.txt")}`);
