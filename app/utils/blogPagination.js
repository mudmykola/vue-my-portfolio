export const resolveBlogPage = (
  value,
  totalPages,
  { dataReady = true } = {}
) => {
  const parsed = Number(Array.isArray(value) ? value[0] : value);
  const requestedPage = Number.isInteger(parsed) && parsed > 0 ? parsed : 1;

  if (!dataReady) return requestedPage;

  const parsedTotalPages = Number(totalPages);
  const pageCount =
    Number.isInteger(parsedTotalPages) && parsedTotalPages > 0
      ? parsedTotalPages
      : 1;

  return Math.min(requestedPage, pageCount);
};
