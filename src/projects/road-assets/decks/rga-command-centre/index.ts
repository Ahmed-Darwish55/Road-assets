/**
 * «مركز القيادة والتحكم — رحلة المنصة الموحدة»
 *
 * deck.json   slides (order, chapter, titles) and every list and figure the scenes show
 * assets/     what does not fit in JSON: the map geometry, the permit image, the data-model trees,
 *             and shots/ — the real screens of the platform, two per view (dark and light)
 *
 * To change what the deck says, edit deck.json. To change how a slide looks or moves, edit its scene
 * in src/features/deck/scenes.
 */
import { SCENES, type DeckDefinition, type DeckFile } from "@/features/deck";
import map from "./assets/map.json";
import permitImage from "./assets/permit.jpg";
import file from "./deck.json";

// assets/trees/<domain>.html → { <domain>: () => html } — each tree is a separate chunk, fetched when it is first opened
const treeFiles = import.meta.glob<string>("./assets/trees/*.html", { query: "?raw", import: "default" });
const trees = Object.fromEntries(Object.entries(treeFiles).map(([path, load]) => [path.split("/").pop()!.replace(".html", ""), load]));

// assets/shots/<key>.jpg → { <key>: url }. Keys are theme pairs: v41 dark + v41L light, ar / en light + arD / enD dark.
const shotFiles = import.meta.glob<string>("./assets/shots/*.jpg", { eager: true, import: "default" });
const shots = Object.fromEntries(Object.entries(shotFiles).map(([path, url]) => [path.split("/").pop()!.replace(".jpg", ""), url]));

const definition: DeckDefinition = { file: file as DeckFile, assets: { map, permitImage, trees, shots }, scenes: SCENES };
export default definition;
