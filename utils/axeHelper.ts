import AxeBuilder from '@axe-core/playwright';
import { Page, TestInfo } from '@playwright/test';
import { ENV } from '../config/env';
import baseline from '../testdata/a11yBaseline.json';

type Violation = Awaited<ReturnType<AxeBuilder['analyze']>>['violations'][number];

/** Runs axe-core (WCAG 2.0 A/AA) and attaches the full JSON report to the Playwright HTML report. */
export async function scanAccessibility(page: Page, testInfo: TestInfo, label: string): Promise<Violation[]> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .exclude('iframe') // third-party widgets are not ours to fix
    .analyze();

  await testInfo.attach(`axe-${label}`, {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });
  return results.violations;
}

/**
 * Only violations that (a) have an impact level configured in ENV.a11yFailImpacts and
 * (b) are not in the agreed baseline will fail the build. This is the "ratchet" approach:
 * known debt is tracked, NEW regressions are blocked.
 */

const FAIL_ON = ['critical', 'serious'];
export function blockingViolations(violations: Violation[]): string[] {
  return violations
  .filter((v) => v.impact && FAIL_ON.includes(v.impact))
    .filter((v) => !(baseline.ignoredRules as string[]).includes(v.id))
    .map((v) => `${v.id} [${v.impact}] - ${v.help} (${v.nodes.length} nodes)`);
}
