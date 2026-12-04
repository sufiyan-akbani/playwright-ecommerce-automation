import AxeBuilder from '@axe-core/playwright';
import { Page, TestInfo } from '@playwright/test';
import { ENV } from '../config/env';
import baseline from '../testdata/a11yBaseline.json';

type Violation = Awaited<ReturnType<AxeBuilder['analyze']>>['violations'][number];

export async function scanAccessibility(page: Page, testInfo: TestInfo, label: string): Promise<Violation[]> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .exclude('iframe')
    .analyze();

  await testInfo.attach(`axe-${label}`, {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });
  return results.violations;
}

const FAIL_ON = ['critical', 'serious'];
export function blockingViolations(violations: Violation[]): string[] {
  return violations
  .filter((v) => v.impact && FAIL_ON.includes(v.impact))
    .filter((v) => !(baseline.ignoredRules as string[]).includes(v.id))
    .map((v) => `${v.id} [${v.impact}] - ${v.help} (${v.nodes.length} nodes)`);
}
