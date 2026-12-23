import { lazyWithRetry as lazy } from '@/app-shell/startup/lazy-with-retry'
import { RailPage } from '@/components/rail-page/RailPage'
import { usePluginPanels } from '@/store/plugins/catalog/plugin-contribution-catalog'
import { BEREICHE_LABEL, BEREICHE_MISSING_HINT, BEREICHE_TAB_KEY } from './bereiche-plugin'

const PluginPanel = lazy(() => import('../right-sidebar/plugin-panels/PluginPanel'))

/** The rail's Bereiche page: the Bereiche plugin's panel, full-size instead of in the right sidebar. */
export default function BereichePage(): React.JSX.Element {
  const installed = usePluginPanels().some((panel) => panel.tabKey === BEREICHE_TAB_KEY)
  return (
    <RailPage as="main" aria-label={BEREICHE_LABEL}>
      {installed ? (
        <PluginPanel tabKey={BEREICHE_TAB_KEY} />
      ) : (
        <div className="flex min-h-0 flex-1 items-center justify-center p-6 text-center text-sm text-muted-foreground">
          {BEREICHE_MISSING_HINT}
        </div>
      )}
    </RailPage>
  )
}
