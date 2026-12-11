import vine from '@vinejs/vine'
import type { FieldContext } from '@vinejs/vine/types'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

type Options = {
  table: string
  column: string
  /** Column that holds the owner, e.g. 'user_id' */
  userColumn?: string
}

type Meta = {
  userId?: number
  expenseReportId?: number // set on update so a report doesn't collide with itself
}

async function uniqueMonth(value: unknown, options: Options, field: FieldContext) {
  const date = DateTime.isDateTime(value) ? value : DateTime.fromJSDate(value as Date)
  if (!date.isValid) return

  const meta = field.meta as Meta

  const query = db
    .from(options.table)
    .where(options.column, '>=', date.startOf('month').toJSDate())
    .andWhere(options.column, '<=', date.endOf('month').toJSDate())

  if (meta.userId) query.where(options.userColumn ?? 'user_id', meta.userId)
  if (meta.expenseReportId) query.whereNot('id', meta.expenseReportId)

  if (await query.first()) {
    field.report('A report already exists for this month', 'uniqueMonth', field)
  }
}

export const uniqueMonthRule = vine.createRule(uniqueMonth)
