// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR env var, default /output).
import * as fs from "node:fs";
import * as path from "node:path";

const RECIPE = `THE 1 KG GOLDEN RING DONUT

DOUGH (about 24 rings): high-protein flour 1000g, instant yeast 14g, caster sugar 120g, fine salt 10g, eggs 3 large (150g), milk 450ml at 38C, unsalted butter 100g softened, vanilla 1 tbsp.

1 KNEAD: Whisk flour, yeast, sugar, salt. Add milk, eggs, vanilla; knead 12 min until the dough leaves the bowl. Beat in butter gradually, knead 8 min more until windowpane-strong.
2 PROOF: Cover, proof 75 min at 27C until doubled. Roll 1cm thick, cut 9cm rings, proof 35 min at 28C until puffy.
3 FRY: Oil at 170C. Fry 3 at a time, 75 sec a side, until golden; drain on a rack.

TOPPINGS: (1) Honey cinnamon sugar: toss warm rings in 100g sugar, 2 tsp cinnamon, 1 tbsp honey. (2) Matcha glaze: melt 150g white chocolate with 40ml cream, whisk in 2 tsp matcha, dip, set 10 min.

TIPS: (1) Not greasy: hold oil at 170C, never crowd the pot. (2) Rise fully: wait for a true double and a windowpane-strong dough. (3) Stay soft: glaze warm, cool on a rack, store airtight 2 days.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars to ${path.join(outDir, "entry.txt")}`);
