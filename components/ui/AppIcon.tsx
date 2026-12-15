import { Image } from 'react-native';
import { k53Icons, type K53IconName } from '@/assets/K53-RSA-Icon-Kit/iconAssets';

export type { K53IconName };

// Visible text supplies the accessible name for these decorative symbols.
export function AppIcon({ name, size = 28, color, muted = false }: { name: K53IconName; size?: number; color?: string; muted?: boolean }) {
  return <Image source={k53Icons[name]} accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden
    resizeMode="contain" style={{ width: size, height: size, tintColor: color, opacity: muted ? 0.45 : 1 }} />;
}
