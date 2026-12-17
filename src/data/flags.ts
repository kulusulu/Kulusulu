// Site visibility. false: every page on kulusulu.com sends visitors to /locked, the coming soon
// screen, where the access code (UNLOCK_CODE in Cloudflare) opens the full site. See worker/index.ts.
// main keeps this false and develop keeps it true. Publish Kulusulu.bat keeps main at false.
export const unveiled = false;
