// The Midnight Toast Recipe Contest — make.fun entry
// Writes one short toast recipe (1-600 characters) to /output/entry.txt.
// One slice of bread, three ordinary pantry ingredients, steps a
// first-time cook can follow in 4 minutes, no special equipment.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Midnight soy-caramel toast — 1 thick slice white bread; 1 tsp soy sauce, 1 tsp brown sugar, 1 tsp sesame seeds. 1 Toast the bread golden on both sides. 2 Stir soy sauce and sugar into a dark syrup. 3 Brush it over the hot toast so it bubbles and turns glossy. 4 Scatter sesame seeds, cut diagonally, eat while the glaze is still crackling. Salty-sweet like the crust of a roast, sticky at the edges, nutty in the middle — the whole thing takes 4 minutes and tastes like you meant it.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters,
  // not only white space. No trailing newline: every character counts.
  const text = RECIPE.trim();
  if (text.length < 1 || text.length > 600) {
    throw new Error(`recipe must be 1-600 characters, got ${text.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} characters to /output/entry.txt`);
}

main();
