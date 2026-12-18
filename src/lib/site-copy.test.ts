/**
 * Copy guard — the shipped copy must match the governing documents.
 *
 * WHY THIS EXISTS
 * `website-specification.test.ts` asserts that WEB and PRODUCT still *say* the
 * right thing. Nothing asserted that the *code* said the same thing, so five
 * strings drifted from their specification and shipped: the footer descriptor
 * lost its location clause and its capitalisation, the diagnostic privacy line
 * lost a comma, three intro card bodies gained a trailing period, and the hero
 * lead used a word the positioning statement does not.
 *
 * THE RULE
 * Every expected string here is READ FROM the document. Nothing is hardcoded.
 * Copying a string into this file would make the test agree with whatever the
 * code happens to say, which is the failure it exists to prevent — so if an
 * extractor stops matching, it throws rather than asserting against an empty
 * expectation that would pass silently.
 *
 * WEB governs the footer descriptor, the positioning statement, the WhatsApp
 * prefill, and the inquiry reasons. PRODUCT governs the historic report email
 * kept with the retired instrument record.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { FDI_1_1_CONFIG } from './fdi/config';
import { bandFor } from './fdi/bands';
import { renderPresentation } from './fdi/report';
import { INQUIRY_TYPES } from './contact/inquiry-types';
import { POSITIONING } from './scalability';
import { WHATSAPP_MESSAGE } from './whatsapp';

const ROOT = process.cwd();

function read(...segments: string[]): string {
  return readFileSync(join(ROOT, ...segments), 'utf8');
}

const WEB = read('docs', 'WEBSITE.md');
const PRODUCT = read('docs', 'PRODUCT.md');

const footerSource = read('src', 'components', 'layout', 'Footer.tsx');
const emailSource = read('src', 'lib', 'email', 'templates', 'FdiReport.tsx');

// ─────────────────────────────────────────────────────────────────────────────
// READING THE DOCUMENTS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Collapses the line wrapping JSX introduces and decodes the entities it needs,
 * so a sentence split across three source lines still compares equal to the one
 * line the document carries it on.
 */
function normalise(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * A missing extraction is a failed test, never an empty expectation. Without
 * this, renaming a heading in PRODUCT would turn every assertion below into
 * `expect(source).toContain('')` — which passes against anything.
 */
function requireCapture(pattern: RegExp, corpus: string, what: string): string {
  const captured = pattern.exec(corpus)?.[1];
  if (!captured || captured.trim().length === 0) {
    throw new Error(`Could not read ${what} from the governing document. The guard cannot run.`);
  }
  return normalise(captured);
}

/**
 * Strips JSX tags without inserting a separator, so `our <a …>Privacy Policy</a>.`
 * reads back as `our Privacy Policy.` with the period still attached.
 */
function visibleText(source: string): string {
  return normalise(source.replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ').replace(/<[^>]+>/g, ''));
}

// ─────────────────────────────────────────────────────────────────────────────
// WEB §5 — FOOTER
// ─────────────────────────────────────────────────────────────────────────────

describe('WEB §5 — the footer descriptor', () => {
  const descriptor = requireCapture(
    /and this descriptor: \*([^*]+)\*/,
    WEB,
    'the footer descriptor',
  );

  it('is one sentence, reproduced word for word', () => {
    expect(visibleText(footerSource)).toContain(descriptor);
  });

  it('is not split into a descriptor plus a separate location line', () => {
    expect(descriptor).toContain('based in Dubai, United Arab Emirates');
    expect(footerSource).not.toContain('>Dubai, United Arab Emirates<');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// WEB §2 — POSITIONING, §5 — WHATSAPP, §8 — INQUIRY REASONS
// ─────────────────────────────────────────────────────────────────────────────

describe('WEB §2 — the locked positioning statement', () => {
  const positioning = requireCapture(
    /Positioning statement, used exactly: \*([^*]+)\*/,
    WEB,
    'the positioning statement',
  );

  it('is the sentence every page reads from the shared source', () => {
    expect(normalise(POSITIONING)).toBe(positioning);
  });
});

describe('WEB §5 — the WhatsApp prefill', () => {
  const prefill = requireCapture(
    /Its prefilled message is exactly: \*([^*]+)\*/,
    WEB,
    'the WhatsApp prefill',
  );

  it('is the message the link actually carries', () => {
    expect(normalise(WHATSAPP_MESSAGE)).toBe(prefill);
  });
});

describe('WEB §8 — the four inquiry reasons', () => {
  const block = requireCapture(
    /four reasons for contact:\s*\n\n((?:- [^\n]+\n)+)/,
    WEB,
    'the inquiry reasons',
  );
  const reasons = block.split(/\s*- /).map((reason) => reason.trim()).filter(Boolean);

  it('reads four reasons from the document', () => {
    expect(reasons).toHaveLength(4);
  });

  it('matches the form, in order', () => {
    expect(INQUIRY_TYPES.map((type) => type.label)).toEqual(reasons);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCT §A10 — THE HISTORIC REPORT EMAIL
// ─────────────────────────────────────────────────────────────────────────────

describe('PRODUCT §A10 — the limitation', () => {
  const limitation = requireCapture(
    /### Limitation — never edited\s*\n+>\s*([^\n]+)/,
    PRODUCT,
    'the §A10 limitation',
  );

  it('is the string the instrument actually carries', () => {
    expect(normalise(FDI_1_1_CONFIG.limitationCopy)).toBe(limitation);
  });

  it('is rendered in the historic report email before its next step', () => {
    expect(emailSource).toContain('{report.limitation}');
    expect(emailSource.indexOf('{report.limitation}')).toBeLessThan(
      emailSource.indexOf('Discuss a Business Clarity Audit'),
    );
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCT §A11 — REPORT EMAIL SUBJECT
// ─────────────────────────────────────────────────────────────────────────────

describe('PRODUCT §A11 — the report email subject', () => {
  const format = requireCapture(/\n\| Subject \| ([^|]+) \|/, PRODUCT, 'the §A11 subject format');

  it.each(FDI_1_1_CONFIG.bands.map((band) => band.minInclusive))(
    'renders the documented format at a score of %i',
    (score) => {
      const band = bandFor(score, FDI_1_1_CONFIG);
      const expected = format
        .replace('{score}', String(score))
        .replace('{Band label}', band.label);
      const actual = `Your ${renderPresentation(score, FDI_1_1_CONFIG.componentScale, band.label, FDI_1_1_CONFIG)}`;

      expect(actual).toBe(expected);
      // §A6 — an index is a value out of 100, never a percentage.
      expect(actual).not.toContain('%');
    },
  );
});
