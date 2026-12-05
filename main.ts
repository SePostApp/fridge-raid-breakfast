import { mkdirSync, writeFileSync } from "node:fs";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
// This recipe is 713 characters — under the limit, with amounts for every
// ingredient, steps in order, and an honest rough protein figure.
const RECIPE = `Fridge-Raid Cheesy Egg Scramble on Toast

Ingredients (1 serving):
- 2 eggs
- 1 slice bread
- 1 handful frozen mixed veg (80g)
- 1 knob butter (10g)
- 2 tbsp grated cheese (20g)
- 2 tbsp Greek yogurt (30g)
- Salt, black pepper, pinch of chilli flakes

Steps:
1. Tip the frozen veg into a mug with a splash of water; microwave 2 minutes and drain (or pour over kettle water and drain).
2. Melt the butter in a pan on medium heat. Crack in the eggs and stir slowly until just set, then fold in the veg and cheese until the cheese melts.
3. Toast the bread, pile the scramble on top, add a dollop of yogurt, salt, pepper and chilli flakes.

Protein: ~26g per serving. Time: 10 minutes. One pan, one mug, one toaster.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
