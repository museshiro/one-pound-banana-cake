import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `One Pound, One Perfect Banana Cake
1 lb (454 g) each: plain flour, butter, sugar, eggs (about 8), very ripe bananas (about 4, skins black). Plus 1 tsp baking powder, 1 tsp bicarbonate of soda, pinch of salt, 1 tsp vanilla.
Brown butter till nutty-amber, cool 10 min — the secret: toffee depth plain butter can't give. Mash bananas, keep lumps. Whisk sugar into warm butter, beat in eggs one at a time, then vanilla. Fold in flour, raising agents and salt, then bananas; stop when no flour shows.
Bake in a greased 9-inch round tin at 180°C (350°F) for 55–60 min, until a skewer comes out clean, top springs back. Cool 15 min in the tin.
Variations: Chocolate swirl — fold in 100 g dark chocolate chips. Spiced rum — add 1 tsp cinnamon, ½ tsp nutmeg, 2 tbsp rum.
Tips: (1) Moist crumb — weigh it all; extra banana, never extra flour. (2) Even rise — room-temperature eggs, level tin; a dome means the oven ran hot. (3) Banana flavour — black-skinned bananas only; yellow ones taste faint.`;

const length = [...RECIPE].length;
if (length < 1 || length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${length}`);
}
if (!RECIPE.trim()) {
  throw new Error("Recipe must not be only white space");
}

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // Directory may already exist; writing below will fail loudly if it is unusable.
}
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${length} characters)`);
