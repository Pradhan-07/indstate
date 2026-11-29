const USERNAME_REGEX = /^[a-z0-9_]{3,24}$/;

export function normalizeUsername(value = '') {
  return String(value).trim().toLowerCase();
}

export function validateUsernameFormat(value = '') {
  const clean = normalizeUsername(value);
  if (!clean) {
    return 'Username is required.';
  }
  if (!USERNAME_REGEX.test(clean)) {
    return 'Username must be 3–24 characters using lowercase letters, numbers, or underscores.';
  }
  return '';
}
