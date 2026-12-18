import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const source = readFileSync(join(root, 'src', 'components', 'layout', 'Navigation.tsx'), 'utf8');

describe('primary navigation', () => {
  it('uses the approved Book a Conversation label on desktop and mobile', () => {
    const label = 'Book a Conversation →';

    expect(source.split(label)).toHaveLength(3);
    expect(source.split('href="/contact"').length - 1).toBeGreaterThanOrEqual(2);
  });

  it('lists exactly the five approved links, in order', () => {
    const links = [...source.matchAll(/\{ href: "([^"]+)", label: "([^"]+)" \}/g)].map(
      ([, href, label]) => `${label} ${href}`,
    );

    expect(links).toEqual([
      'Approach /#pillars',
      'Services /services',
      'Insights /insights',
      'About /about',
      'Contact /contact',
    ]);
  });

  it('carries no retired CTA or route', () => {
    expect(source).not.toMatch(/health check/i);
    expect(source).not.toContain('/diagnostic');
    expect(source).not.toContain('/results');
  });
});
