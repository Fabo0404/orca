import { LayoutGrid } from 'lucide-react'
import { appStoreActions } from '@/store/actions'
import { useAppStoreKey } from '@/store/use-app-store-keys'
import { navigateFromRail } from '../app-rail/app-rail-navigation'
import { BEREICHE_LABEL } from './bereiche-plugin'
import {
  APP_RAIL_ICON_SIZE,
  APP_RAIL_ICON_STROKE_WIDTH,
  AppRailButton,
  RailItem
} from '../app-rail/AppRailButton'

/** Bereiche's rail button, under Workspaces and Activity; it never folds into More. */
export function BereicheRailButton({ tabStop }: { tabStop: boolean }): React.JSX.Element {
  const active = useAppStoreKey('activeView', (activeView) => activeView === 'bereiche')
  const label = BEREICHE_LABEL
  return (
    <RailItem tooltip={label}>
      <AppRailButton
        itemId="bereiche"
        icon={
          <LayoutGrid
            size={APP_RAIL_ICON_SIZE}
            strokeWidth={APP_RAIL_ICON_STROKE_WIDTH}
            aria-hidden
          />
        }
        label={label}
        active={active}
        tabStop={tabStop}
        onClick={() => navigateFromRail(() => appStoreActions.openBereichePage())}
      />
    </RailItem>
  )
}
