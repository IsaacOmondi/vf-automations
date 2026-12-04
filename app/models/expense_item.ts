import { ExpenseItemSchema } from '#database/schema'
import { belongsTo, hasOne } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasOne } from '@adonisjs/lucid/types/relations'

import Currency from '#models/currency'
import ExpenseReport from '#models/expense_report'
import ExpenseType from '#models/expense_type'

export default class ExpenseItem extends ExpenseItemSchema {
  @hasOne(() => Currency)
  declare currency: HasOne<typeof Currency>

  @belongsTo(() => ExpenseReport)
  declare expenseReport: BelongsTo<typeof ExpenseReport>

  @hasOne(() => ExpenseType)
  declare expenseType: HasOne<typeof ExpenseType>
}
