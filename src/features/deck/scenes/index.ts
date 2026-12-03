/**
 * The scene library, in dependency order (a scene may reuse geometry published by an earlier one).
 * A deck shows the scenes its deck.json lists, in the JSON's order — adding a scene here does not add a slide.
 *
 * To add a scene: create scenes/my-scene.ts with defineScene(), add it below, then list it under "slides" in deck.json.
 */
import type { SceneFactory } from "../engine/types";
import intro from "./intro";
import cover from "./cover";
import agenda from "./agenda";
import centre from "./centre";
import scatteredApps from "./scattered-apps";
import hub from "./hub";
import features from "./features";
import screens from "./screens";
import personas from "./personas";
import integrations from "./integrations";
import achievements from "./achievements";
import counters from "./counters";
import weighStations from "./weigh-stations";
import challenges from "./challenges";
import infrastructure from "./infrastructure";
import network from "./network";
import architecture from "./architecture";
import dataModel from "./data-model";
import standards from "./standards";
import roadLifecycle from "./road-lifecycle";
import roadCoding from "./road-coding";
import lrs from "./lrs";
import closedLoop from "./closed-loop";
import userExperience from "./user-experience";
import designProcess from "./design-process";
import devPhases from "./dev-phases";
import roadmap from "./roadmap";
import expansion from "./expansion";
import hajjUmrah from "./hajj-umrah";
import ai from "./ai";
import builder from "./builder";
import finale from "./finale";

export const SCENES: readonly (readonly [string, SceneFactory])[] = [
  ["intro", intro],
  ["cover", cover],
  ["agenda", agenda],
  ["centre", centre],
  ["scattered-apps", scatteredApps],
  ["hub", hub],
  ["features", features],
  ["screens", screens],
  ["personas", personas],
  ["integrations", integrations],
  ["achievements", achievements],
  ["counters", counters],
  ["weigh-stations", weighStations],
  ["challenges", challenges],
  ["infrastructure", infrastructure],
  ["network", network],
  ["architecture", architecture],
  ["data-model", dataModel],
  ["standards", standards],
  ["road-lifecycle", roadLifecycle],
  ["road-coding", roadCoding],
  ["lrs", lrs],
  ["closed-loop", closedLoop],
  ["user-experience", userExperience],
  ["design-process", designProcess],
  ["dev-phases", devPhases],
  ["roadmap", roadmap],
  ["expansion", expansion],
  ["hajj-umrah", hajjUmrah],
  ["ai", ai],
  ["builder", builder],
  ["finale", finale],
];
