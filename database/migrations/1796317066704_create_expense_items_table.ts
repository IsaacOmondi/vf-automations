import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'expense_items'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('expense_report_id').references('expense_reports.id')
      table.integer('expenese_type_id').references('expense_types.id')
      table.integer('currency_id').references('currencies.id')
      table.string('description').notNullable()
      table.boolean('receipt').defaultTo(true)
      table.integer('amount').notNullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
