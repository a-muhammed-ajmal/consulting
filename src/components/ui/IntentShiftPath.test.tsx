/** @jest-environment node */
import { renderToStaticMarkup } from 'react-dom/server';
import { INTENT_SHIFT } from '@/lib/scalability';
import { IntentShiftPath } from './IntentShiftPath';

describe('intent shift picture', () => {
  const html = renderToStaticMarkup(<IntentShiftPath />);

  it('shows every word of the shift, once each and in order', () => {
    const items = [...html.matchAll(/<li\b[^>]*>(.*?)<\/li>/g)].map(([, inner]) => inner.replace(/<[^>]+>/g, ''));
    expect(items).toEqual([...INTENT_SHIFT.from, ...INTENT_SHIFT.to]);
  });

  it('gives every word its own icon', () => {
    const items = [...html.matchAll(/<li\b[^>]*>(.*?)<\/li>/g)];
    for (const [, inner] of items) expect(inner).toContain('<svg');
  });

  it('draws the line without a broken coordinate', () => {
    expect(html).not.toContain('NaN');
    expect(html).not.toContain('undefined');
  });
});
