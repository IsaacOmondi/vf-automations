import ExpenseReport from '#models/expense_report'
import { createExpenseReportValidator } from '#validators/expense_report'
import type { HttpContext } from '@adonisjs/core/http'

export default class ExpenseReportsController {
  async index({ auth, view }: HttpContext) {
    return view.render('pages/expense_reports/index', {
      expense_reports: await ExpenseReport.all(),
      user: auth.user!,
    })
  }

  async store({ request, auth, response }: HttpContext) {
    const payload = await request.validateUsing(createExpenseReportValidator, {
      meta: { userId: auth.user!.id },
    })
    const expenseReport = await ExpenseReport.create({ ...payload, userId: auth.user!.id })
    expenseReport.save()

    response.redirect().toRoute('expense-reports.index')
  }

  async create({ view }: HttpContext) {
    return view.render('expense_reports/create')
  }
}
