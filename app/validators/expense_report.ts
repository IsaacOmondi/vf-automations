import vine from '@vinejs/vine'
import { uniqueMonthRule } from '#validators/rules/unique_month'

export const createExpenseReportValidator = vine
  .withMetaData<{ userId: number; expenseReportId?: number }>()
  .create({
    homeCity: vine.string(),
    travellingTo: vine.string(),
    startDate: vine
      .date({ formats: ['iso8601'] })
      .use(uniqueMonthRule({ table: 'expense_reports', column: 'start_date' }))
      .transform((value) => value.startOf('month')),
    endDate: vine
      .date({ formats: ['iso8601'] })
      .use(uniqueMonthRule({ table: 'expense_reports', column: 'end_date' }))
      .transform((value) => value.endOf('month')),
  })
