import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RETIRED_INQUIRY_TYPES, inquiryTypeLabel } from './inquiry-labels';
import { INQUIRY_TYPES, isInquiryTypeValue } from './inquiry-types';

describe('contact inquiry types', () => {
  it('offers exactly the three pillars and "Something else", in order', () => {
    expect(INQUIRY_TYPES.map((type) => type.label)).toEqual([
      'Committed & Competent Teams',
      'Simple & Sustainable AI Systems',
      'Profitable & Magnetic Strategies',
      'Something else',
    ]);
  });

  it('accepts only the active values for new submissions', () => {
    for (const type of INQUIRY_TYPES) expect(isInquiryTypeValue(type.value)).toBe(true);
    for (const type of RETIRED_INQUIRY_TYPES) expect(isInquiryTypeValue(type.value)).toBe(false);
  });

  it('never offers a Business Health Check or Audit reason', () => {
    for (const type of INQUIRY_TYPES) {
      expect(type.label).not.toMatch(/health check|clarity audit|diagnostic/i);
    }
  });

  it('still labels historic inquiries stored under retired values', () => {
    expect(inquiryTypeLabel('health-check-followup')).toBe('Following up on my Business Health Check result');
    expect(inquiryTypeLabel('teams')).toBe('Committed & Competent Teams');
    expect(inquiryTypeLabel('unknown-slug')).toBe('unknown-slug');
  });
});

describe('client bundle boundary', () => {
  it('keeps retired labels out of the module the public form imports', () => {
    const source = readFileSync(join(process.cwd(), 'src', 'lib', 'contact', 'inquiry-types.ts'), 'utf8');
    expect(source).not.toMatch(/health check|clarity audit/i);
  });
});
