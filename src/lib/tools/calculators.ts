export function automation(
  cases: number,
  before: number,
  review: number,
  rate: number,
  fees: number,
) {
  const hours = (cases * (before - review)) / 60;
  const monthly = hours * rate - fees;
  return { hours, monthly, annual: monthly * 12 };
}

export function relaunch(budget: number, contribution: number, conversion: number, months: number) {
  const orders = Math.ceil(budget / contribution);
  const enquiries = Math.ceil((orders * 100) / conversion);
  return { orders, enquiries, perMonth: Math.ceil(enquiries / months) };
}
