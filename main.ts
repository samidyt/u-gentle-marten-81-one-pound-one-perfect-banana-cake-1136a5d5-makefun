import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake — make.fun bounty entry.
// The program writes one recipe text to /output/entry.txt (UTF-8, 1-1000 chars).
const ENTRY = `ONE POUND BANANA CAKE
You need: 1 lb (454 g) plain flour, 1 lb (454 g) butter, 1 lb (454 g) caster sugar, 1 lb (454 g) eggs (8 large), 1 lb (454 g) very ripe bananas (4, skins black), 2 tsp baking powder, 1 tsp vanilla, a pinch of salt.
Heat oven to 180°C (160°C fan/350°F). Butter and line a 23 cm round tin.
Cream butter and sugar 4-5 minutes until pale and fluffy. Beat in eggs one at a time, then vanilla. Mash bananas until almost smooth; fold in. Sift in flour, baking powder, salt; fold gently until just combined.
Bake 55-65 min until deep golden and a skewer comes out clean. Cool 15 min in the tin, then on a rack.
Crumb: buttery, tender, damp — eat it warm, smelling of caramel and ripe banana.
Variations: fold in 100 g dark chocolate chips for molten pockets; or brown half the butter and add cinnamon.
Tips: bananas black-spotted or darker — green ones give no flavour; cream butter well or it rises unevenly; pull it out the moment the skewer is clean, or it dries.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
