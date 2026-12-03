/// <reference types="vite/client" />

declare module '*.tsx?raw' {
  const source: string;
  export default source;
}
