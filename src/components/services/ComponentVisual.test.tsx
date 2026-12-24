import { renderToStaticMarkup } from 'react-dom/server';
import { PILLARS } from '@/lib/scalability';
import { COMPONENT_VISUALS, ComponentVisual } from './ComponentVisual';

const names = PILLARS.flatMap((pillar) => pillar.components.map((component) => component.name));
const html = (name: string) => renderToStaticMarkup(<ComponentVisual name={name} />);
const text = (name: string) => html(name).replace(/<[^>]+>/g, '');

describe('ComponentVisual', () => {
  it('has one visual for every pillar component, and none left over', () => {
    expect(Object.keys(COMPONENT_VISUALS).sort()).toEqual([...names].sort());
  });

  it('gives every component a different visual', () => {
    expect(new Set(names.map(html)).size).toBe(names.length);
  });

  it.each(names)('draws %s and hides it from screen readers', (name) => {
    expect(html(name)).toMatch(/^<div aria-hidden="true"/);
    expect(text(name)).not.toBe('');
  });

  it('keeps the source order of A.S.K.', () => {
    expect(text('A.S.K.-Based Hiring')).toBe('1Attitude2Skill3Knowledge');
  });

  it('shows eight value squares and two selling squares', () => {
    const squares = html('The 80/20 Marketing Rule');
    expect(squares.match(/aspect-square rounded-md bg-brand"/g)).toHaveLength(8);
    expect(squares.match(/aspect-square rounded-md bg-accent"/g)).toHaveLength(2);
  });

  it('renders nothing for an unknown component', () => {
    expect(html('Unknown')).toBe('');
  });
});
