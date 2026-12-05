/**
 * Host half of the approval-session-grant bundle.
 *
 * It declares the plugin's configuration schema; every field is volatile, so
 * the settings service exposes it as an editable form and a change applies to
 * the running plugin without a restart. The behaviour itself lives in the
 * browser bundle (client.js), which reads these values through the client
 * `configForms` service.
 *
 * `@deepseek-ai/schemastery` is a peer shipped with DSH. A locally linked
 * bundle is resolved through a junction, so a bare import may miss the
 * profile's hoisted `node_modules`; fall back to a resolver anchored there.
 */
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Load a DSH peer package from the running installation or the profile. */
async function loadPeer(spec) {
  try {
    return await import(spec);
  } catch (primary) {
    const home = process.env.DSH_HOME || join(homedir(), '.dsh');
    const profile = process.env.DSH_PROFILE || process.env.DSHA_STARTUP_PROFILE || 'desktop';
    const bases = [
      join(home, 'profiles', profile, 'node_modules', '__dsh_resolver__.cjs'),
      join(home, 'profiles', 'node_modules', '__dsh_resolver__.cjs'),
    ];
    for (const base of bases) {
      try {
        return await import(pathToFileURL(createRequire(base).resolve(spec)).href);
      } catch {
        // Try the next anchor.
      }
    }
    throw primary;
  }
}

const schemaModule = await loadPeer('@deepseek-ai/schemastery');
const Schema = schemaModule.default ?? schemaModule;

/** Every configuration field the settings form edits. */
export const Config = Schema.object({
  /** Interface language of the plugin: the DSH locale, Russian, or English. */
  language: Schema.union(['auto', 'ru', 'en']).default('auto').volatile(),
  /** Which approval prompts offer the third, session-scoped choice. */
  sessionOptionScope: Schema.union(['file-tools', 'all']).default('file-tools').volatile(),
  /** Where the consequence of the session choice is explained. */
  hint: Schema.union(['inline', 'tooltip', 'hidden']).default('tooltip').volatile(),
  /** Whether a failing card hands the request back to the shipped approval panel. */
  fallbackOnError: Schema.boolean().default(true).volatile(),
});

/** No host-side behaviour: the browser bundle owns the approval UI. */
export function apply() {}
