import { Link, type ExternalPathString } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import type { ComponentProps } from 'react';
import { Platform } from 'react-native';

type ExternalLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { href: ExternalPathString };

export function ExternalLink({ href, onPress, ...props }: ExternalLinkProps) {
  return (
    <Link {...props} target="_blank" rel="noopener noreferrer" href={href} onPress={(event) => {
      onPress?.(event);
      if (!event.defaultPrevented && Platform.OS !== 'web') {
        event.preventDefault();
        void WebBrowser.openBrowserAsync(href).catch(() => undefined);
      }
    }} />
  );
}
