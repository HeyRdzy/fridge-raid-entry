import { mkdirSync, writeFileSync } from "node:fs";

// 7 A.M. Shakshuka Frico Skillet — 10 min, 1 pan, ~27 g protein.
// Two real named techniques (not invented descriptions): shakshuka
// (eggs poached in a spiced sauce) and frico (cheese fried into a
// crisp golden lace). Winner lessons applied: exact grams + household
// measures for every ingredient, timed steps with heat, 2 genuinely
// different variations, 3 tips with reasons, honest protein math
// (2 eggs 12 g + 30 g cheddar 8 g + yogurt 3 g + bread 4 g = ~27 g),
// concrete sensory ending. Target 900-1000 chars (banana density).
const entry = `7 A.M. SHAKSHUKA FRICO SKILLET — 10 MIN, 1 PAN
2 large eggs; 80 g frozen peppers; 200 g tinned tomatoes; 30 g grated cheddar; 1 slice bread; 1 tbsp oil; 1 garlic clove; 1/2 tsp each paprika, cumin, pinch chilli; 2 tbsp yogurt; salt.
1. Dry pan: toast bread 1 min/side; cut into soldiers.
2. Same pan, oil in, peppers + garlic 2 min.
3. Bloom paprika + cumin 30 sec.
4. Tomatoes in; simmer 2 min till thick.
5. 2 wells, crack in eggs, lid on 3 min till whites set, yolks jiggle.
6. Cheddar ring round eggs, lid off, 1 min till golden frico lace.
7. Yogurt on top. Break a yolk, drag a soldier through: smoky, tangy, runny gold, shattering lace. ~27 g protein.
VARIATIONS: (1) Bean shakshuka: 200 g baked beans for tomatoes + hot sauce, no yogurt. (2) Mushroom-feta: 100 g mushrooms for peppers, 40 g feta for cheddar.
TIPS: Yolks: lid on 3 min only; heat finishes them off-heat. Frico: cheese on bare pan, never on eggs; don't move till amber. Peppers: frozen straight in, high heat; never thaw.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
