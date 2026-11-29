import { BrowserContext } from '@playwright/test';

/** Third-party ad / analytics hosts. They inject overlays (e.g. Google vignette) and cause flaky clicks. */
const BLOCKED_HOSTS = [
  'googlesyndication.com',
  'doubleclick.net',
  'googleadservices.com',
  'adservice.google.com',
  'google-analytics.com',
  'googletagmanager.com',
];

export async function blockAds(context: BrowserContext): Promise<void> {
  await context.route(
    (url) => BLOCKED_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`)),
    (route) => route.abort(),
  );
}
