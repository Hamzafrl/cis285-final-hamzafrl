export function calculateMonthlyBudget(
  monthlyBudget: number,
  currentMonthSpending: number,
) {
  const remaining = monthlyBudget - currentMonthSpending

  const percentage =
    monthlyBudget > 0
      ? (currentMonthSpending / monthlyBudget) * 100
      : currentMonthSpending > 0
        ? 100
        : 0

  const overBudget = currentMonthSpending > monthlyBudget

  return {
    remaining,
    percentage,
    overBudget,
  }
}
