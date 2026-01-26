/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_AMT_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

