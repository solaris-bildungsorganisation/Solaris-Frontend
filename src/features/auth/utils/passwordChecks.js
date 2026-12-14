/**
 * Pure helper evaluating the 3 password requirements and returning
 * individual flags plus the total score (0..3).
 *
 * @param {string} password
 * @returns {{ minLength: boolean, hasNumber: boolean, hasSymbol: boolean, score: number }}
 */
export function getPasswordChecks(password = '') {
  const value = typeof password === 'string' ? password : '';
  const minLength = value.length >= 8;
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[^A-Za-z0-9]/.test(value);
  const score =
    (minLength ? 1 : 0) + (hasNumber ? 1 : 0) + (hasSymbol ? 1 : 0);

  return {
    minLength,
    hasNumber,
    hasSymbol,
    score,
  };
}
