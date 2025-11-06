interface ImportMetaEnv {
    readonly VITE_GT_VERSION: string,
    readonly VITE_GT_APP: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv,
}
