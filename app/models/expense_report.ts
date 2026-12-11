import { ExpenseReportSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import User from '#models/user'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class ExpenseReport extends ExpenseReportSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}
