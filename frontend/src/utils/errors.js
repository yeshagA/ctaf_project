/**
 * FastAPI error responses come in two shapes:
 *  - { detail: "Some message" }                      → plain string, from HTTPException
 *  - { detail: [{ type, loc, msg, input, ctx }, …] }  → array, from pydantic validation (422)
 *
 * React can't render the second shape directly (it's an array of objects),
 * so every place that shows a server error must go through this first.
 */
export function getErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  const detail = err?.response?.data?.detail;

  if (!detail) return fallback;
  if (typeof detail === 'string') return detail;

  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        const field = Array.isArray(item.loc) ? item.loc[item.loc.length - 1] : null;
        return field ? `${field}: ${item.msg}` : item.msg;
      })
      .join(' · ');
  }

  return fallback;
}