import { mkdirSync, writeFileSync } from "node:fs";

const entry = "One pack Indomie Mi Goreng (85 g), half the seasoning sachet only. Broth boost: 1 salted egg yolk, mashed with 1 tsp chilli-crisp oil and 1 tsp lime juice. Protein: 60 g tinned sardines, drained. Vegetables: 40 g bean sprouts, 2 lime leaves torn. Egg: 1 egg, soft-boiled 6 minutes. Toppings: 1 tbsp fried shallots, 1 spring onion sliced. Boil 400 ml water, high heat. Cook noodles 2 minutes 30 seconds, drain, keep 3 tbsp noodle water. Off heat, stir yolk paste and noodle water into the noodles, add half the seasoning, toss 20 seconds. Top with sardines, sprouts, lime leaves, halved egg, shallots and spring onion. Eat at once. Variation 1: swap sardines for 80 g firm tofu, pan-fried 2 minutes a side. Variation 2: swap lime for calamansi and add 1 tsp sambal. Tip 1: half the sachet keeps the salted yolk in charge, not the packet. Tip 2: never boil the yolk paste — heat kills its silk. Tip 3: drain fully and toss off heat, or the noodles go soggy in 2 minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
