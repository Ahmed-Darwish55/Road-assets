/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PAGES_BASE?: string;
  readonly VITE_DECKS_BASE?: string;
  readonly VITE_DEFAULT_LANG?: string;
  readonly VITE_DEFAULT_THEME?: string;
  readonly VITE_HERO_3D?: string;
  readonly VITE_PROJECT?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv }
