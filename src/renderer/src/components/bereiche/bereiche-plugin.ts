import { pluginPanelTabKey } from '../../../../shared/plugins/frames/plugin-tab-key'

// The Bereiche page hosts this plugin's panel full-size; the plugin lives in its own repo (orca-bereiche).
export const BEREICHE_PLUGIN_KEY = 'local.bereiche'
export const BEREICHE_PANEL_ID = 'bereiche'
export const BEREICHE_TAB_KEY = pluginPanelTabKey(BEREICHE_PLUGIN_KEY, BEREICHE_PANEL_ID)

/** The page shows this panel, so the right sidebar leaves it out. */
export function isBereichePanelTab(tabKey: string): boolean {
  return tabKey === BEREICHE_TAB_KEY
}

// Fork-only copy, German like the plugin it opens; kept out of the upstream locale catalogs.
export const BEREICHE_LABEL = 'Bereiche'
export const BEREICHE_MISSING_HINT =
  'Das Plugin „Bereiche“ (local.bereiche) ist nicht geladen oder ausgeschaltet. Lade es mit „orca plugin dev load“ aus dem Ordner orca-bereiche.'
