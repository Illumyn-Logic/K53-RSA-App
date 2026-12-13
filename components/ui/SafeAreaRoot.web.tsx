import type { CSSProperties, PropsWithChildren } from 'react';
import { theme } from '@/constants/theme';

// Browser insets update through CSS without React updates during hydration.
export function SafeAreaRoot({ children }: PropsWithChildren) {
  return <div style={style}>{children}</div>;
}

const style: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minWidth: 0,
  minHeight: 0,
  boxSizing: 'border-box',
  backgroundColor: theme.colors.bg,
  paddingTop: 'env(safe-area-inset-top, 0px)',
  paddingRight: 'env(safe-area-inset-right, 0px)',
  paddingBottom: 'env(safe-area-inset-bottom, 0px)',
  paddingLeft: 'env(safe-area-inset-left, 0px)',
};
