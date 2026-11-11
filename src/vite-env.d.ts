/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TAWK_PROPERTY_ID?: string
  readonly VITE_TAWK_WIDGET_ID?: string
  readonly VITE_ADMIN_USERNAME?: string
  readonly VITE_ADMIN_PASSWORD?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  Tawk_API?: TawkApi
  Tawk_LoadStart?: Date
}

interface TawkApi {
  [key: string]: unknown
  onChatMessageVisitor?: (message: unknown) => void
  addTags?: (tags: string[], callback?: (error?: unknown) => void) => void
  addEvent?: (
    eventName: string,
    metadata?: Record<string, string>,
    callback?: (error?: unknown) => void,
  ) => void
}

declare module '*.PNG' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.avif' {
  const src: string;
  export default src;
}
