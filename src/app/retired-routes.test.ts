jest.mock('@/lib/env', () => ({ SITE_URL: 'https://www.muhammedajmal.com' }));

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PHASE_TEST } from 'next/constants';
import nextConfig, { RETIRED_ROUTE_REDIRECTS } from '../../next.config';
import sitemap from './sitemap';

const root = process.cwd();

const RETIRED_PATHS = ['/diagnostic', '/diagnostic/fdi', '/results', '/results/fdi'];

describe('retired Business Health Check routes', () => {
  it('registers exactly the four retired paths', () => {
    expect(RETIRED_ROUTE_REDIRECTS.map((redirect) => redirect.source)).toEqual(RETIRED_PATHS);
  });

  it.each(RETIRED_PATHS)('%s returns a permanent 308 to the home page', async (path) => {
    const config = nextConfig(PHASE_TEST);
    const redirects = await config.redirects!();
    const match = redirects.find((redirect) => redirect.source === path);

    expect(match).toBeDefined();
    expect(match).toMatchObject({ destination: '/', permanent: true });
  });

  it('removes the public pages and the public quiz API', () => {
    for (const segments of [
      ['src', 'app', 'diagnostic'],
      ['src', 'app', 'results'],
      ['src', 'app', 'api', 'fdi'],
      ['src', 'components', 'fdi'],
      ['src', 'app', 'api', 'submit', 'route.ts'],
    ]) {
      expect(existsSync(join(root, ...segments))).toBe(false);
    }
  });

  it('keeps the protected admin views of historic sessions', () => {
    for (const segments of [
      ['src', 'app', 'admin', 'fdi', 'page.tsx'],
      ['src', 'app', 'admin', 'fdi', '[id]', 'page.tsx'],
      ['src', 'app', 'api', 'admin', 'fdi', 'sessions', '[id]', 'test-status', 'route.ts'],
      ['src', 'lib', 'fdi', 'score.ts'],
    ]) {
      expect(existsSync(join(root, ...segments))).toBe(true);
    }
  });

  it('no longer links admin to the retired test mode', () => {
    const admin = readFileSync(join(root, 'src', 'app', 'admin', 'fdi', 'page.tsx'), 'utf8');
    expect(admin).not.toContain('/diagnostic');
  });

  it('drops every retired path from the sitemap', () => {
    const urls = sitemap().map((entry) => new URL(entry.url).pathname);
    for (const path of RETIRED_PATHS) {
      expect(urls).not.toContain(path);
    }
  });
});
