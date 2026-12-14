export function calculateInstallment(
  vehicleValue: number,
  downPayment: number,
  months: number,
  monthlyRatePercent: number,
) {
  const principal = vehicleValue - downPayment;
  if (principal <= 0 || months <= 0 || monthlyRatePercent < 0) return null;

  const rate = monthlyRatePercent / 100;
  if (rate === 0) return principal / months;

  return (principal * rate) / (1 - Math.pow(1 + rate, -months));
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
