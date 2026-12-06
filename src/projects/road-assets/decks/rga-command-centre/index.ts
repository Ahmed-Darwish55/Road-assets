/**
 * «مركز القيادة والتحكم — رحلة المنصة الموحدة»
 *
 * deck.json   slides (order, chapter, titles) and every list and figure the scenes show
 * assets/     what does not fit in JSON: the map geometry, the permit image, the data-model trees
 *
 * To change what the deck says, edit deck.json. To change how a slide looks or moves, edit its scene
 * in src/features/deck/scenes.
 */
import { SCENES, type DeckDefinition, type DeckFile } from "@/features/deck";
import map from "./assets/map.json";
import permitImage from "./assets/permit.jpg";
import file from "./deck.json";

// assets/trees/<domain>.html → { <domain>: html }
const treeFiles = import.meta.glob<string>("./assets/trees/*.html", { eager: true, query: "?raw", import: "default" });
const trees = Object.fromEntries(Object.entries(treeFiles).map(([path, html]) => [path.split("/").pop()!.replace(".html", ""), html]));

// assets/screen-<key>.jpg → { <key>: url } — dark and light twins of every screen: v41 / v41L … per persona view, ar / arD and en / enD for the overview
const shotFiles = import.meta.glob<string>("./assets/screen-*.jpg", { eager: true, query: "?url", import: "default" });
const shots = Object.fromEntries(Object.entries(shotFiles).map(([path, url]) => [path.split("screen-").pop()!.replace(".jpg", ""), url]));

const definition: DeckDefinition = { file: file as DeckFile, assets: { map, permitImage, trees, shots }, scenes: SCENES };
export default definition;
