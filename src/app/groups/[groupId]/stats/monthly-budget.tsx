'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Currency } from '@/lib/currency'
import { calculateMonthlyBudget } from '@/lib/monthly-budget'
import { formatCurrency } from '@/lib/utils'
import { useLocale } from 'next-intl'

type Props = {
  monthlyBudget?: number | null
  currentMonthSpending?: number
  currency?: Currency
}

export function MonthlyBudget({
  monthlyBudget,
  currentMonthSpending,
  currency,
}: Props) {
  const locale = useLocale()

  if (
    monthlyBudget == null ||
    currentMonthSpending === undefined ||
    !currency
  ) {
    return null
  }

  const { remaining, percentage, overBudget } = calculateMonthlyBudget(
    monthlyBudget,
    currentMonthSpending,
  )

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>Monthly Budget</CardTitle>
        <CardDescription>
          Track your group&apos;s spending for the current month.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Monthly budget</p>
            <p className="text-xl font-semibold">
              {formatCurrency(currency, monthlyBudget, locale)}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Current spending</p>
            <p className="text-xl font-semibold">
              {formatCurrency(currency, currentMonthSpending, locale)}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Remaining budget</p>
            <p
              className={`text-xl font-semibold ${
                overBudget ? 'text-red-500' : 'text-green-500'
              }`}
            >
              {formatCurrency(currency, remaining, locale)}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Budget used</p>
            <p className="text-xl font-semibold">
              {monthlyBudget === 0 ? 'N/A' : `${percentage.toFixed(1)}%`}
            </p>
          </div>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={`h-full rounded-full ${
              overBudget ? 'bg-red-500' : 'bg-green-500'
            }`}
            style={{
              width: `${Math.max(0, Math.min(percentage, 100))}%`,
            }}
          />
        </div>

        <p
          className={`text-sm font-medium ${
            overBudget ? 'text-red-500' : 'text-green-500'
          }`}
        >
          {overBudget
            ? 'Warning: Monthly budget exceeded!'
            : 'Within monthly budget'}
        </p>
      </CardContent>
    </Card>
  )
}
