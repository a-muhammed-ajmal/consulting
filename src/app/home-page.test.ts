import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

describe('home-page graphics', () => {
  it('does not show an unsupported home-page band meter', () => {
    const home = readFileSync(join(root, 'src', 'app', 'page.tsx'), 'utf8');

    expect(home).not.toContain('IndexBandMeter');
    expect(home).not.toContain('Critical');
    expect(home).not.toContain('Developing');
    expect(home).not.toContain('Progressing');
  });
});
