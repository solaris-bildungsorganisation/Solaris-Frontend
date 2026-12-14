/** Shared e-mail validation for the authentication forms. */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * @param {string} value
 * @returns {boolean} true when the trimmed value looks like an e-mail address
 */
export function isValidEmail(value) {
  return EMAIL_REGEX.test(String(value).trim());
}
