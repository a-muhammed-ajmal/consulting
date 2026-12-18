/**
 * The contact form's inquiry categories — the single source of truth.
 *
 * The stored `value` is what lands in `contact_enquiries.inquiry_type` and is
 * therefore permanent; the `label` is what the visitor actually read when they
 * chose it. The notification email must show the label, not the slug, so both
 * live here rather than being duplicated across the form, the route, and the
 * template.
 *
 * WEB §8 Contact — the three pillars plus "Something else". These are reasons
 * for getting in touch, not an offer menu.
 *
 * This module is imported by the client form, so it carries the active values
 * only. Labels for retired values live in `inquiry-labels.ts`, which only
 * server code imports.
 */

export interface InquiryType {
  readonly value: string;
  readonly label: string;
}

export const INQUIRY_TYPES: readonly InquiryType[] = [
  { value: 'teams', label: 'Committed & Competent Teams' },
  { value: 'ai-systems', label: 'Simple & Sustainable AI Systems' },
  { value: 'strategies', label: 'Profitable & Magnetic Strategies' },
  { value: 'other', label: 'Something else' },
];

export function isInquiryTypeValue(value: string): boolean {
  return INQUIRY_TYPES.some((type) => type.value === value);
}
