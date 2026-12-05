import { calculateMonthlyBudget } from './monthly-budget'

describe('calculateMonthlyBudget', () => {
  it('handles zero spending', () => {
    expect(calculateMonthlyBudget(50000, 0)).toEqual({
      remaining: 50000,
      percentage: 0,
      overBudget: false,
    })
  })

  it('calculates spending below the budget', () => {
    expect(calculateMonthlyBudget(50000, 20000)).toEqual({
      remaining: 30000,
      percentage: 40,
      overBudget: false,
    })
  })

  it('handles spending exactly equal to the budget', () => {
    expect(calculateMonthlyBudget(50000, 50000)).toEqual({
      remaining: 0,
      percentage: 100,
      overBudget: false,
    })
  })

  it('detects spending above the budget', () => {
    expect(calculateMonthlyBudget(50000, 60000)).toEqual({
      remaining: -10000,
      percentage: 120,
      overBudget: true,
    })
  })

  it('handles a zero budget without spending', () => {
    expect(calculateMonthlyBudget(0, 0)).toEqual({
      remaining: 0,
      percentage: 0,
      overBudget: false,
    })
  })

  it('handles spending with a zero budget', () => {
    expect(calculateMonthlyBudget(0, 10000)).toEqual({
      remaining: -10000,
      percentage: 100,
      overBudget: true,
    })
  })
})
