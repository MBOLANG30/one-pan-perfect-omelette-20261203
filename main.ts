// One Pan, One Perfect Omelette — make.fun entry.
// Writes the winning omelette recipe (plain text) to /output/entry.txt.
// Node 22, standard library only (fs, path). No network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `The Classic French Fine-Herb Omelette
Ingredients: 3 large eggs, 1 tbsp cold butter plus 1 tsp for the pan, 1 tbsp cream, 1/4 tsp salt, pinch white pepper, 1 tbsp chopped chives and parsley.
1. Whisk eggs, cream, salt and pepper 30 seconds until just blended, no foam.
2. Melt butter in an 8-inch nonstick pan over medium heat until it foams, about 1 minute.
3. Pour in eggs; stir gently with a spatula for 20 seconds, then let set 30 seconds.
4. Sprinkle herbs over one half, fold, and slide onto a warm plate after 10 seconds.
Variations: swap herbs for grated Gruyere and diced ham; or add sauteed mushrooms and thyme.
Tips: (1) Pull the pan off the heat while the top still glistens — carryover heat finishes it. (2) Never brown the butter; foam means ready. (3) Serve at once; an omelette waits for no one.`;

// Gate check (competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 1000 characters, not only whitespace). Fail loudly instead of
// writing an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry length ${RECIPE.length} outside gate 1-1000 chars`);
}
if (RECIPE.includes("\r") || RECIPE.trim().length === 0) {
  throw new Error("entry must not contain CR or be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
