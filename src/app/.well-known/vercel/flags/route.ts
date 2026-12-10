import { createFlagsDiscoveryEndpoint, getProviderData } from "flags/next";
import * as flags from "@/flags";

// Flags Explorer (Vercel Toolbar) calls this endpoint to discover the flags defined in code.
// Requests are verified by the Flags SDK, so this only responds to authorized callers.
export const GET = createFlagsDiscoveryEndpoint(() => getProviderData(flags));
