# Feature Plan: F3 – Monthly Budget

**Student:** Hamza Frljuckic

**Course:** CIS 285 – Software Engineering Tools

## 1. Existing System (Part A)

### Architecture

Spliit uses a layered architecture consisting of Next.js, React, TypeScript, tRPC, Prisma, and PostgreSQL. The presentation layer contains pages, forms, and reusable React components. The API layer uses tRPC procedures to handle requests and Zod to validate input. The business logic layer handles group management, expenses, and spending calculations. Prisma provides access to the PostgreSQL database.

Architecture diagram: `design/final/architecture.puml`

### Data Model

The existing database contains eight models: Group, Participant, Expense, ExpensePaidFor, Category, ExpenseDocument, RecurringExpenseLink, and Activity. A group can contain multiple participants and expenses. Each expense has a paying participant and can be shared among multiple participants through ExpensePaidFor. Categories organize expenses, while documents, recurring expense links, and activities provide additional functionality. The SplitMode, RecurrenceRule, and ActivityType enums define supported behaviors.

Data model diagram: `design/final/data-model.puml`

### Request Trace: Add an Expense

1. `src/app/groups/[groupId]/expenses/create/page.tsx` displays the expense creation page.
2. `src/app/groups/[groupId]/expenses/create-expense-form.tsx` handles expense creation.
3. `src/app/groups/[groupId]/expenses/expense-form.tsx` collects expense information.
4. `src/trpc/routers/groups/expenses/create.procedure.ts` handles the creation request.
5. `src/lib/schemas.ts` defines input validation.
6. `src/lib/api.ts` handles database-related business logic.
7. `src/lib/prisma.ts` provides the Prisma database connection.
8. PostgreSQL stores the expense and its associated participant relationships.

## 2. Existing Code Changes

| File | Purpose |
|---|---|
| `prisma/schema.prisma` | Adds the optional monthlyBudget field to Group. |
| `src/components/group-form.tsx` | Adds the monthly budget input to group forms. |
| `src/lib/schemas.ts` | Defines budget input validation. |
| `src/lib/api.ts` | Handles saving, updating, and removing budgets. |
| `src/trpc/routers/groups/stats/overview.procedure.ts` | Calculates current-month spending and returns budget information. |
| `src/app/groups/[groupId]/stats/page.client.tsx` | Integrates the budget component into the Stats page. |
| `src/lib/schemas.test.ts` | Tests input validation. |
| `src/lib/totals.test.ts` | Tests spending calculations. |
| `package.json` | Registers the demo seed command. |
| `README.md` | Documents the feature and instructions. |

### New Files

- `src/app/groups/[groupId]/stats/monthly-budget.tsx` – Displays budget information and warnings.
- `src/lib/monthly-budget.ts` – Calculates remaining budget and percentage used.
- `src/lib/monthly-budget.test.ts` – Tests budget calculations.
- `src/scripts/seedDemo.ts` – Creates the demonstration group and sample expenses.

## 3. Requirements

### FR-01: Set a Monthly Budget

Given a user is creating or editing a group, when they enter and save a valid monthly budget, then the budget is stored in the database.

### FR-02: Update or Remove a Budget

Given a group has an existing monthly budget, when the user changes or removes the budget through group settings, then the saved budget is updated accordingly.

### FR-03: Display Monthly Budget Statistics

Given a group has a monthly budget and expenses, when the user opens the Stats page, then the monthly budget, current spending, remaining budget, and percentage used are displayed.

### FR-04: Display Budget Warnings

Given a group has a monthly budget, when current spending exceeds the budget, then the progress bar becomes red and an over-budget warning appears. Spending within the budget displays a green progress bar.

### FR-05: Calculate Current-Month Spending

Given a group contains expenses from different months or reimbursements, when monthly spending is calculated, then previous-month expenses and reimbursements are excluded.

### NFR-01: Maintain Existing Functionality

The monthly budget feature must not break existing expense management, group management, or spending calculations. Groups without a budget must continue functioning normally.

### Out of Scope

- Individual participant budgets.
- Category-specific budgets.
- Email or push notifications.
- Historical monthly budget reports.
- Automatically preventing expenses when the budget is exceeded.

## 4. Design

### Database

An optional `monthlyBudget` integer field is added to the Group model. Monetary values are stored in minor currency units, consistent with existing expense amounts. A null value indicates that no budget is configured.

Migration: `20261204213751_add_monthly_budget`

### API

Existing group creation and update operations support the monthly budget field. Zod validation checks budget input on the server. The statistics overview procedure retrieves budget information and calculates current-month spending independently of the selected statistics period.

### User Interface

The group creation and settings forms contain an optional monthly budget input. The Stats page displays a Monthly Budget card when a budget is configured.

Example layout:

| Monthly Budget | Amount |
|---|---:|
| Monthly budget | $500.00 |
| Current spending | $600.00 |
| Remaining budget | -$100.00 |
| Budget used | 120% |

Progress bar: Red

Warning: Monthly budget exceeded!

### Sequence Diagram

The Stats page requests statistics through tRPC. The server retrieves group and expense information through Prisma, calculates current-month spending, and returns the information to the user interface. The Monthly Budget component calculates the remaining budget and percentage used and displays the appropriate warning.

Sequence diagram: `design/final/sequence.puml`

### Demo Data

The `npm run seed:demo` command creates a group with the ID `final-demo`, three participants, a $500 monthly budget, and two expenses totaling $600. The script uses fixed record IDs to prevent duplicate records when executed repeatedly.

## 5. Test Results

| Requirement | Test | Result |
|---|---|---|
| FR-01 | Created a group with a $500 monthly budget. | Pass |
| FR-02 | Updated the budget to $750 and removed it through group settings. | Pass |
| FR-03 | Verified $600 spending, -$100 remaining, and 120% usage. | Pass |
| FR-04 | Verified green and red progress bars and the over-budget warning. | Pass |
| FR-05 | Verified that previous-month expenses are excluded and ran spending calculation tests. | Pass |
| NFR-01 | Ran the existing automated test suite. | Pass |

### Automated Verification

- 44 test suites passed.
- 534 automated tests passed.
- TypeScript validation passed.
- Prettier formatting passed.
- GitHub CI checks passed.
- Demo seed script executed successfully.
- Demo group verified in the browser.

## 6. AI Review

ChatGPT assisted with reviewing the feature requirements, implementation, UML diagrams, testing, and documentation. The feature plan was reviewed against the assignment requirements and expanded to include missing architecture explanations, acceptance criteria, affected files, and test results.

The final documentation was completed after the initial implementation.

Additional AI usage information is available in `AI_LOG.md`.