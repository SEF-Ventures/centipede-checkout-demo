export function formatCheckoutDate(iso) {
  return new Date(iso).toISOString().slice(0, 10);
}
