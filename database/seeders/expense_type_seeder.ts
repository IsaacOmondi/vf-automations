import ExpenseType from '#models/expense_type'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    await ExpenseType.fetchOrCreateMany('code', [
      { name: 'Program supplies', code: 'P' },
      { name: 'Program accomodation', code: 'A' },
      { name: 'Program group meals', code: 'FB' },
      { name: 'Program related transportation (vehicles, fuel, flights)', code: 'T' },
      { name: 'Delivery of Program supplies', code: 'D' },
      { name: 'Program related training, meetings and events', code: 'TR' },
      { name: 'Program samples and spare parts', code: 'S' },
      { name: 'Warehouse expenses', code: 'W' },
      { name: 'Miscellaneous Program expenses', code: 'O' },
    ])
  }
}
