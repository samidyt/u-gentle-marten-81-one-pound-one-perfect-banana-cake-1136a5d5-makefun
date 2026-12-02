import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `ONE POUND BANANA CAKE

Heat the oven to 180C (350F). Butter and line a 20cm (8in) loaf tin.

Cream 1lb (454g) soft butter with 1lb (454g) sugar for 4 min until pale and fluffy. Beat in 1lb (454g) eggs, about 4, one at a time. Mash 1lb (454g) very ripe bananas and stir them in. Fold in 1lb (454g) self-raising flour with a pinch of salt, just until no dry streaks remain. Spoon into the tin and level the top.

Bake 55-60 min until deep gold and a skewer comes out clean. Cool in the tin 10 min, then turn out. The crumb is soft and buttery, the top lightly caramelised, the banana flavour deep, warm and sweet.

VARIATIONS: Stir in a handful of dark chocolate chips and a pinch of cinnamon. Or swap half the sugar for brown sugar and add chopped walnuts.

TIPS: Use bananas that are black-flecked and soft - unripe fruit gives no flavour. Do not overmix once the flour goes in, or the cake turns tough and flat. Bake on the lowest shelf so the middle rises evenly and stays moist.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
