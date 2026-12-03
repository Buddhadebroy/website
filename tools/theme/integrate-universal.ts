/**
 * Packages the canonical theme: delivery/universal-astra-child/universal-astra-child.zip.
 * (Brand files are written into universal-astra-child/ by build-theme.ts; there is no per-site theme.)
 *
 *   npx tsx tools/theme/integrate-universal.ts
 */
import { packageUniversal } from "./build-theme.ts";

if (import.meta.url === `file://${process.argv[1]}`) packageUniversal();
