import { WHATSAPP_MESSAGE, resolveWhatsAppLink } from './whatsapp';

describe('resolveWhatsAppLink', () => {
  it('returns null when the optional WhatsApp channel is not configured', () => {
    expect(resolveWhatsAppLink(undefined)).toBeNull();
  });

  it('carries the approved conversation prefill, word for word', () => {
    expect(WHATSAPP_MESSAGE).toBe(
      "Hi Ajmal, I'd like to talk about building a successful and scalable business.",
    );
    expect(WHATSAPP_MESSAGE).not.toMatch(/health check|clarity audit/i);
  });

  it('normalises an E.164 number and pre-fills the conversation message', () => {
    expect(resolveWhatsAppLink('+971 50 123 4567')).toBe(
      `https://wa.me/971501234567?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    );
  });

  it('rejects a configured value that is not an E.164 number', () => {
    expect(() => resolveWhatsAppLink('not-a-number')).toThrow(
      'NEXT_PUBLIC_WHATSAPP_NUMBER must be an E.164 phone number',
    );
  });
});
