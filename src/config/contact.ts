// ─────────────────────────────────────────────────────────────
// Ekohra contact settings — fill these in once, used site-wide.
// Anything left empty is simply hidden on the site.
// ─────────────────────────────────────────────────────────────
export const CONTACT = {
  /** Your business email, shown on the contact page. */
  email: '',
  /** WhatsApp number with country code, digits only. e.g. '919876543210' */
  whatsapp: '',
  /** Your Instagram handle without the @. e.g. 'ekohra.studio' */
  instagram: 'ekohra.studio',
  /**
   * Free access key from https://web3forms.com (enter your email there, the key arrives by email).
   * With it, every contact-form enquiry is emailed to you. This key is safe to keep in the website code.
   */
  web3formsKey: '1acb255e-b8ae-4209-a586-b0f8c4c771ad',
};

export const whatsappLink = (text?: string) =>
  CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '';

export const instagramLink = () => (CONTACT.instagram ? `https://instagram.com/${CONTACT.instagram}` : '');

/** Shows a number like 919876543210 as +91 98765 43210. */
export const prettyPhone = (digits: string) =>
  digits.startsWith('91') && digits.length === 12 ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}` : `+${digits}`;
