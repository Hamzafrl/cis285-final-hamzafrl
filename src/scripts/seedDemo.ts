import 'dotenv/config'
import { Client } from 'pg'

async function main() {
  const client = new Client({
    connectionString:
      process.env.POSTGRES_URL_NON_POOLING ?? process.env.POSTGRES_PRISMA_URL,
  })

  await client.connect()

  try {
    await client.query('BEGIN')

    await client.query(`
      INSERT INTO "Group"
        ("id", "name", "currency", "monthlyBudget")
      VALUES
        ('final-demo', 'Monthly Budget Demo', '$', 50000)
      ON CONFLICT ("id") DO UPDATE SET
        "monthlyBudget" = 50000
    `)

    await client.query(`
      INSERT INTO "Participant" ("id", "name", "groupId")
      VALUES
        ('final-demo-john', 'John', 'final-demo'),
        ('final-demo-jane', 'Jane', 'final-demo'),
        ('final-demo-jack', 'Jack', 'final-demo')
      ON CONFLICT ("id") DO NOTHING
    `)

    await client.query(`
      INSERT INTO "Expense"
        ("id", "title", "amount", "groupId",
         "paidById", "expenseDate")
      VALUES
        ('final-demo-groceries', 'Groceries', 20000,
         'final-demo', 'final-demo-john', CURRENT_DATE),
        ('final-demo-rent', 'Rent', 40000,
         'final-demo', 'final-demo-jane', CURRENT_DATE)
      ON CONFLICT ("id") DO UPDATE SET
        "expenseDate" = CURRENT_DATE,
        "amount" = EXCLUDED."amount"
    `)

    await client.query(`
      INSERT INTO "ExpensePaidFor"
        ("expenseId", "participantId", "shares")
      SELECT e.id, p.id, 1
      FROM "Expense" e
      CROSS JOIN "Participant" p
      WHERE e.id IN ('final-demo-groceries', 'final-demo-rent')
        AND p.id IN (
          'final-demo-john',
          'final-demo-jane',
          'final-demo-jack'
        )
      ON CONFLICT ("expenseId", "participantId") DO NOTHING
    `)

    await client.query('COMMIT')

    console.log('Demo group successfully seeded.')
    console.log('Group URL: /groups/final-demo')
    console.log('Monthly budget: $500')
    console.log('Monthly spending: $600')
    console.log('Budget usage: 120%')
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    await client.end()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
