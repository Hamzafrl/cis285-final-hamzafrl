import { expenseFormSchema, groupFormSchema } from './schemas'

function byAmountExpense(amount: string, shares: string[]) {
  return {
    expenseDate: new Date('2026-09-01'),
    title: 'Dinner',
    amount,
    paidBy: 'a',
    splitMode: 'BY_AMOUNT',
    saveDefaultSplittingOptions: false,
    isReimbursement: false,
    paidFor: shares.map((shares, i) => ({ participant: `p${i}`, shares })),
  }
}

function issueMessages(input: unknown): string[] {
  const result = expenseFormSchema.safeParse(input)
  return result.success ? [] : result.error.issues.map((i) => i.message)
}

describe('expenseFormSchema, split by amount', () => {
  it('accepts amounts that add up to the expense amount', () => {
    expect(
      issueMessages(
        byAmountExpense('524.34', [
          '110.11',
          '209.74',
          '104.87',
          '89.14',
          '10.48',
        ]),
      ),
    ).toEqual([])
  })

  it('rejects amounts one cent off', () => {
    expect(
      issueMessages(
        byAmountExpense('524.34', [
          '110.11',
          '209.74',
          '104.87',
          '89.14',
          '10.49',
        ]),
      ),
    ).toEqual(['amountSum'])
  })

  it('sums amounts typed with a decimal comma', () => {
    expect(
      issueMessages(byAmountExpense('100', ['50', '30', '20,00'])),
    ).toEqual([])
  })

  it('reports an emptied amount instead of throwing on it', () => {
    expect(issueMessages(byAmountExpense('100', ['60', '']))).toEqual([
      'noZeroShares',
      'amountSum',
    ])
  })
})
describe('groupFormSchema monthly budget', () => {
  const validGroup = {
    name: 'Test Group',
    information: '',
    currency: '$',
    currencyCode: 'USD',
    participants: [{ name: 'Hamza' }],
  }

  it('accepts a positive monthly budget', () => {
    expect(
      groupFormSchema.safeParse({
        ...validGroup,
        monthlyBudget: 50000,
      }).success,
    ).toBe(true)
  })

  it('accepts a null monthly budget', () => {
    expect(
      groupFormSchema.safeParse({
        ...validGroup,
        monthlyBudget: null,
      }).success,
    ).toBe(true)
  })

  it('rejects a negative monthly budget', () => {
    expect(
      groupFormSchema.safeParse({
        ...validGroup,
        monthlyBudget: -100,
      }).success,
    ).toBe(false)
  })

  it('rejects a decimal monthly budget', () => {
    expect(
      groupFormSchema.safeParse({
        ...validGroup,
        monthlyBudget: 100.5,
      }).success,
    ).toBe(false)
  })
})
