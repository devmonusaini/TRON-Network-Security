export {}; // ✅ VERY IMPORTANT (makes file a module)

declare global {
  interface Window {
    tronWeb?: any;
  }
}