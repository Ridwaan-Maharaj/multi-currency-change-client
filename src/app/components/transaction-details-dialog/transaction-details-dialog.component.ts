import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Transaction } from '../../models/currency.model';

@Component({
  selector: 'app-transaction-details-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatCardModule,
    MatListModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-container">
      <div class="dialog-header">
        <h2 mat-dialog-title>Transaction Details</h2>
        <button mat-icon-button (click)="onClose()" class="close-button">
          <mat-icon>close</mat-icon>
        </button>
      </div>
      
      <mat-dialog-content>
        <div class="transaction-info">
          <div class="info-row">
            <span class="label">Date & Time:</span>
            <span class="value">{{ formatDate(data.transactionDate) }}</span>
          </div>
          <div class="info-row">
            <span class="label">Currency:</span>
            <span class="value">{{ data.currencyCode }}</span>
          </div>
          <div class="info-row">
            <span class="label">Amount Owed:</span>
            <span class="value">{{ getCurrencySymbol() }}{{ data.amountOwed.toFixed(2) }}</span>
          </div>
          <div class="info-row">
            <span class="label">Amount Paid:</span>
            <span class="value">{{ getCurrencySymbol() }}{{ data.amountPaid.toFixed(2) }}</span>
          </div>
          <div class="info-row highlight">
            <span class="label">Change Due:</span>
            <span class="value">{{ getCurrencySymbol() }}{{ data.changeDue.toFixed(2) }}</span>
          </div>
        </div>

        <mat-card class="breakdown-card">
          <mat-card-header>
            <mat-card-title>Change Breakdown</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <mat-list class="breakdown-list">
              <mat-list-item *ngFor="let item of data.changeBreakdown" class="breakdown-item">
                <span class="denomination">{{ item.displayName }}</span>
                <span class="multiplier">×</span>
                <span class="count">{{ item.count }}</span>
              </mat-list-item>
              <mat-list-item *ngIf="data.changeBreakdown.length === 0" class="no-change">
                No change due
              </mat-list-item>
            </mat-list>
          </mat-card-content>
        </mat-card>
      </mat-dialog-content>
      
      <mat-dialog-actions align="end">
        <button mat-button (click)="onClose()">Close</button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container {
      max-width: 500px;
    }
    
    .dialog-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }
    
    .close-button {
      margin-left: auto;
    }
    
    .transaction-info {
      margin-bottom: 24px;
    }
    
    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #f0f0f0;
    }
    
    .info-row.highlight {
      background-color: #e8f5e8;
      margin: 8px -16px;
      padding: 12px 16px;
      border-radius: 4px;
      font-weight: bold;
    }
    
    .label {
      font-weight: 500;
      color: #666;
    }
    
    .value {
      font-weight: bold;
    }
    
    .breakdown-card {
      margin-top: 16px;
    }
    
    .breakdown-list {
      padding: 0;
    }
    
    .breakdown-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 0;
    }
    
    .denomination {
      font-weight: bold;
      min-width: 80px;
    }
    
    .multiplier {
      color: #666;
    }
    
    .count {
      background-color: #e3f2fd;
      padding: 2px 8px;
      border-radius: 12px;
      font-weight: bold;
    }
    
    .no-change {
      color: #666;
      font-style: italic;
    }
  `]
})
export class TransactionDetailsDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<TransactionDetailsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Transaction
  ) { }

  onClose(): void {
    this.dialogRef.close();
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  getCurrencySymbol(): string {
    const currencySymbols: { [key: string]: string } = {
      'USD': '$',
      'ZAR': 'R',
      'EUR': '€'
    };
    return currencySymbols[this.data.currencyCode] || this.data.currencyCode;
  }
}
