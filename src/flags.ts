import { flag } from "flags/next";

/**
 * Gates the Pokémon search experience: the /search page, the navbar link, and the home page CTA.
 *
 * Defaults to on so production behavior is unchanged. Override it per-session from the
 * Flags Explorer in the Vercel Toolbar (available on preview deployments).
 */
export const searchFlag = flag<boolean>({
  key: "pokemon-search",
  description: "Enables the Pokémon search page and the links that point to it",
  defaultValue: true,
  options: [
    { value: false, label: "Off" },
    { value: true, label: "On" },
  ],
  decide() {
    return true;
  },
});
