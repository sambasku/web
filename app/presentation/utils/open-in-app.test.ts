import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  isInAppBrowserUserAgent,
  isMobileUserAgent,
  sambaskuAppDeepLink,
  shouldShowOpenInAppBar,
} from './open-in-app.ts';

describe('open-in-app', () => {
  it('sambaskuAppDeepLink menambahkan host app', () => {
    assert.equal(sambaskuAppDeepLink('/words/Abad'), 'sambasku://app/words/Abad');
    assert.equal(sambaskuAppDeepLink('words/Abad'), 'sambasku://app/words/Abad');
  });

  it('deteksi mobile dan WhatsApp', () => {
    assert.equal(
      isMobileUserAgent(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
      ),
      true,
    );
    assert.equal(
      isInAppBrowserUserAgent(
        'Mozilla/5.0 (iPhone) WhatsApp/2.24.0',
      ),
      true,
    );
    assert.equal(
      shouldShowOpenInAppBar(
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      ),
      false,
    );
  });
});