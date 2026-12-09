import { describe, expect, it } from 'vitest';
import { createDefaultContent, parseSiteContent } from '@/lib/site-content';

describe('mock website content', () => {
  it('keeps the required Walta Reel hero wording in the default content', () => {
    const content = createDefaultContent();
    expect(content.home.reelKicker).toBe('THE REEL');
    expect(content.home.reelTitle).toBe('WALTA REEL');
  });

  it('accepts an exported content backup without changing its records', () => {
    const content = createDefaultContent();
    const result = parseSiteContent(JSON.parse(JSON.stringify(content)));
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.gallery.photos).toHaveLength(192);
      expect(result.data.films.map(film => film.slug)).toEqual(content.films.map(film => film.slug));
    }
  });

  it('rejects an invalid film slug before it becomes a public URL', () => {
    const content = createDefaultContent();
    const firstFilm = content.films[0];
    expect(firstFilm).toBeDefined();
    if (!firstFilm) return;
    firstFilm.slug = 'Invalid Slug!';
    expect(parseSiteContent(content).success).toBe(false);
  });

  it('rejects a backup with an invalid public contact email', () => {
    const content = createDefaultContent();
    content.settings.directEmail = 'not-an-email';
    expect(parseSiteContent(content).success).toBe(false);
  });
});
