import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ChangeCalculatorService } from '../../services/change-calculator.service';
import { Transaction } from '../../models/currency.model';
import { TransactionDetailsDialogComponent } from '../transaction-details-dialog/transaction-details-dialog.component';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatListModule,
    MatProgressBarModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './transaction-history.component.html',
  styleUrls: ['./transaction-history.component.css']
})
export class TransactionHistoryComponent implements OnInit {
  transactions: Transaction[] = [];
  loading = false;

  displayedColumns: string[] = ['date', 'currency', 'owed', 'paid', 'change', 'actions'];

  constructor(
    private changeService: ChangeCalculatorService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {
    this.loading = true;
    this.changeService.getTransactions().subscribe({
      next: (transactions: Transaction[]) => {
        this.transactions = transactions;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Failed to load transactions', error);
        this.loading = false;
        this.transactions = [];
      }
    });
  }

  viewDetails(transaction: Transaction): void {
    this.dialog.open(TransactionDetailsDialogComponent, {
      width: '500px',
      data: transaction
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  getCurrencySymbol(currencyCode: string): string {
    const currencySymbols: { [key: string]: string } = {
      'USD': '$',
      'ZAR': 'R',
      'EUR': '€'
    };
    return currencySymbols[currencyCode] || currencyCode;
  }
}
