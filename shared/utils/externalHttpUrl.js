const HTTP_URL_PREFIX = /^https?:\/\/[^/?#\s]+/i;
const URL_CONTROL_CHARACTERS = /[\\\u0000-\u001f\u007f]/;

export const normalizeExternalHttpUrl = (value) => {
  const candidate = String(value ?? '').trim();

  if (
    !candidate ||
    !HTTP_URL_PREFIX.test(candidate) ||
    URL_CONTROL_CHARACTERS.test(candidate)
  ) {
    return '';
  }

  try {
    const url = new URL(candidate);

    if (
      !['http:', 'https:'].includes(url.protocol) ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      return '';
    }

    return url.href;
  } catch {
    return '';
  }
};
