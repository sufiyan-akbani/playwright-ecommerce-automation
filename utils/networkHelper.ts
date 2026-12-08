import { BrowserContext } from "@playwright/test";

const BLOCKED_HOSTS = [
  "googlesyndication.com",
  "doubleclick.net",
  "googleadservices.com",
  "adservice.google.com",
  "google-analytics.com",
  "googletagmanager.com",
];

export async function blockAds(context: BrowserContext): Promise<void> {
  await context.route(
    (url) =>
      BLOCKED_HOSTS.some(
        (h) => url.hostname === h || url.hostname.endsWith(`.${h}`),
      ),
    (route) => route.abort(),
  );
}
