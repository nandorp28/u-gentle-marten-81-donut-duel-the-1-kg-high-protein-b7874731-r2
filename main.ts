import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const RECIPE = `1 KG HIGH-PROTEIN DONUTS (makes 24)

Mix 1 kg high-protein flour, 12 g instant yeast, 100 g sugar and 18 g salt. Warm 480 ml milk to 40°C and whisk in 3 eggs (150 g). Pour into the flour and mix to a shaggy dough. Rest 20 min — strong flour needs this soak to relax.
Knead 12 min until smooth and stretchy (windowpane test), then knead in 90 g soft butter for 2 min more.
Proof 1: cover and leave 60–75 min in a warm spot until doubled.
Roll 1.5 cm thick, cut rings, rest 10 min. Proof 2: 30–40 min until puffy and springy to touch.
Fry in oil at 175°C, 90 seconds per side, until deep golden. Drain 2 min on a rack.
Toppings: (1) Vanilla glaze — 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla. (2) Cinnamon sugar — 100 g sugar and 2 tsp cinnamon; toss warm donuts in it.
Tips: 1) Keep oil at 175°C — cooler oil soaks in and makes donuts greasy. 2) Never rush the rise: doubled dough fries light, under-proofed stays dense. 3) Glaze while warm and store covered — they stay soft for 2 days.`;

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} chars) to ${outDir}`);
