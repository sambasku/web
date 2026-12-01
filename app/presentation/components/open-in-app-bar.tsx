import { useMemo } from 'react';
import { Alert, Anchor, Button, Group, Text } from '@mantine/core';
import { Smartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  isInAppBrowserUserAgent,
  sambaskuAppDeepLink,
  shouldShowOpenInAppBar,
} from '@/presentation/utils/open-in-app';

type OpenInAppBarProps = {
  /** Path di app, contoh `/words/Abad` */
  appPath: string;
};

export function OpenInAppBar({ appPath }: OpenInAppBarProps) {
  const { t } = useTranslation();
  const deepLink = sambaskuAppDeepLink(appPath);

  const visible = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    return shouldShowOpenInAppBar(navigator.userAgent);
  }, []);

  const inAppBrowser = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    return isInAppBrowserUserAgent(navigator.userAgent);
  }, []);

  if (!visible) return null;

  return (
    <Alert
      variant="light"
      color="teal"
      radius="md"
      icon={<Smartphone size={18} />}
      title={t('openInApp_title')}
    >
      <Group gap="sm" wrap="wrap" align="center">
        <Text size="sm">{t('openInApp_body')}</Text>
        <Button
          component="a"
          href={deepLink}
          size="compact-sm"
          variant="filled"
          color="teal"
        >
          {t('openInApp_cta')}
        </Button>
      </Group>
      {inAppBrowser ? (
        <Text size="xs" c="dimmed" mt="xs">
          {t('openInApp_whatsappHint')}
        </Text>
      ) : (
        <Text size="xs" c="dimmed" mt="xs">
          {t('openInApp_fallback')}{' '}
          <Anchor href={deepLink} size="xs" fw={500}>
            {deepLink}
          </Anchor>
        </Text>
      )}
    </Alert>
  );
}