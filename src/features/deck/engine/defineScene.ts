import type { SceneFactory } from "./types";

/** Identity helper: gives a scene module its types without changing it. */
export const defineScene = (factory: SceneFactory): SceneFactory => factory;
