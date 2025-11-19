import { Routes } from '@angular/router';
import { NewTransactionComponent } from './components/new-transaction/new-transaction.component';
import { TransactionHistoryComponent } from './components/transaction-history/transaction-history.component';

export const routes: Routes = [
  { path: '', redirectTo: '/new', pathMatch: 'full' },
  { path: 'new', component: NewTransactionComponent },
  { path: 'history', component: TransactionHistoryComponent },
  { path: '**', redirectTo: '/new' }
];
