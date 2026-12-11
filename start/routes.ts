/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router.on('/').render('pages/home').as('home')

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store'])

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.on('/dashboard').render('pages/dashboard').as('dashboard')
    router.post('logout', [controllers.Session, 'destroy'])
    router.get('expense-reports', [controllers.ExpenseReports, 'index']).as('expense-reports.index')
    router
      .get('expense-reports/create', [controllers.ExpenseReports, 'create'])
      .as('expense-reports.create')
    router
      .post('expense-reports/store', [controllers.ExpenseReports, 'store'])
      .as('expense-reports.store')
  })
  .use(middleware.auth())
