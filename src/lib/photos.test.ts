import { ARTICLES, CATEGORIES } from './articles';
import { PHOTOS, PILLAR_PHOTOS, articleCover, categoryCover } from './photos';
import { PILLARS } from './scalability';

describe('photo register', () => {
  it('gives every photograph a file and alt text', () => {
    for (const photo of Object.values(PHOTOS)) {
      expect(photo.image).toBeDefined();
      expect(photo.alt.length).toBeGreaterThan(10);
    }
  });

  it('covers every pillar, so no pillar renders without its picture', () => {
    for (const pillar of PILLARS) expect(PILLAR_PHOTOS[pillar.id]).toBeDefined();
  });

  it('gives each pillar its own picture', () => {
    expect(new Set(PILLARS.map((pillar) => PILLAR_PHOTOS[pillar.id])).size).toBe(PILLARS.length);
  });

  it('gives every article and category a cover', () => {
    const covers = ARTICLES.map((article) => articleCover(article.slug));
    expect(new Set(covers).size).toBe(ARTICLES.length);
    for (const category of CATEGORIES) expect(categoryCover(category.slug).alt).toBeTruthy();
  });

  it('falls back to a real picture for an unknown slug', () => {
    expect(articleCover('not-registered')).toBe(PHOTOS.notebookDesk);
    expect(categoryCover('not-registered')).toBe(PHOTOS.notebookDesk);
  });
});
