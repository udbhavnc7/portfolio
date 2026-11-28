/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "true" in a build for a static host, which cannot serve /api/contributions. */
  readonly VITE_STATIC_HOSTING?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
