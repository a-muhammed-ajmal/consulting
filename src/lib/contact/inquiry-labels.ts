/**
 * Readable labels for stored inquiries — server-side only.
 *
 * Kept apart from `inquiry-types.ts` so the retired labels never reach the
 * client bundle of the public contact form. Imported by the contact route, the
 * notification email, and the protected admin view.
 */
import { INQUIRY_TYPES, type InquiryType } from './inquiry-types';

/**
 * Values the form accepted before this release. New submissions can no longer
 * carry them, but stored inquiries do, so /admin and any re-rendered
 * notification still show the label the visitor actually chose.
 */
export const RETIRED_INQUIRY_TYPES: readonly InquiryType[] = [
  { value: 'health-check-followup', label: 'Following up on my Business Health Check result' },
  { value: 'clarity-audit-question', label: 'A question about the Business Clarity Audit' },
  { value: 'operating-question', label: 'A specific operating question' },
];

/**
 * Historic rows may carry a retired value, or a slug from the older six-service
 * list. New public submissions are restricted to the active values above.
 * An unknown value falls back to the raw stored value rather than throwing or
 * showing blank — a subject line reading the slug is still better than one
 * reading "undefined".
 */
export function inquiryTypeLabel(value: string): string {
  return (
    INQUIRY_TYPES.find((type) => type.value === value)?.label ??
    RETIRED_INQUIRY_TYPES.find((type) => type.value === value)?.label ??
    value
  );
}
