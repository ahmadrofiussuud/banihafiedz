const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatIdr(amount: number): string {
  if (!Number.isSafeInteger(amount)) {
    throw new RangeError("Nominal IDR harus berupa safe integer.");
  }

  return idrFormatter.format(amount);
}
