// ─────────────────────────────────────────────────────────────
// Ekohra contact settings — fill these in once, used site-wide.
// Anything left empty is simply hidden on the site.
// ─────────────────────────────────────────────────────────────
export const CONTACT = {
  /** Your business email, shown on the contact page. */
  email: '',
  /** Your Instagram handle without the @. e.g. 'ekohra.studio' */
  instagram: 'ekohra.studio',
  /**
   * Free access key from https://web3forms.com (enter your email there, the key arrives by email).
   * With it, every contact-form enquiry is emailed to you. This key is safe to keep in the website code.
   */
  web3formsKey: '1acb255e-b8ae-4209-a586-b0f8c4c771ad',
};


export const instagramLink = () => (CONTACT.instagram ? `https://instagram.com/${CONTACT.instagram}` : '');

