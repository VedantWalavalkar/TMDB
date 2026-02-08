export function validateSearchParams(
  q: string | null,
  page: string | null
) {
  const query = q?.trim() ?? '';

  if (query.length < 2) {
    throw new Error('Query must be at least 2 characters long');
  }

  const pageNumber = Number(page ?? 1);

  if (Number.isNaN(pageNumber) || pageNumber < 1) {
    throw new Error('Page must be a number greater than or equal to 1');
  }

  return {
    query,
    page: pageNumber,
  };
}