import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ChangeCalculatorService } from '../../services/change-calculator.service';
import { Currency, DenominationBreakdown } from '../../models/currency.model';

@Component({
  selector: 'app-new-transaction',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatListModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './new-transaction.component.html',
  styleUrls: ['./new-transaction.component.css']
})
export class NewTransactionComponent implements OnInit {
  transactionForm: FormGroup;
  currencies: Currency[] = [];
  breakdown: DenominationBreakdown[] = [];
  changeDue: number = 0;
  loading = false;
  calculated = false;

  constructor(
    private fb: FormBuilder,
    private changeService: ChangeCalculatorService,
    private snackBar: MatSnackBar
  ) {
    this.transactionForm = this.fb.group({
      currencyCode: ['', Validators.required],
      amountOwed: ['', [Validators.required, Validators.min(0.01)]],
      amountPaid: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.loadCurrencies();
  }

  loadCurrencies(): void {
    this.changeService.getCurrencies().subscribe({
      next: (currencies) => {
        this.currencies = currencies;
        if (currencies.length > 0) {
          this.transactionForm.patchValue({ currencyCode: currencies[0].code });
        }
      },
      error: (error) => {
        this.showError('Failed to load currencies');
        console.error('Error loading currencies:', error);
      }
    });
  }

  calculateChange(): void {
    if (this.transactionForm.valid) {
      const request = this.transactionForm.value;

      if (request.amountPaid < request.amountOwed) {
        this.showError('Amount paid cannot be less than amount owed');
        return;
      }

      this.loading = true;
      this.calculated = false;

      this.changeService.calculateChange(request).subscribe({
        next: (response) => {
          this.changeDue = response.changeDue;
          this.breakdown = response.breakdown;
          this.loading = false;
          this.calculated = true;
        },
        error: (error) => {
          this.showError(error.error?.error || 'Failed to calculate change');
          this.loading = false;
          this.changeDue = 0;
          this.breakdown = [];
          this.calculated = false;
        }
      });
    }
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }

  getCurrencySymbol(): string {
    const currencyCode = this.transactionForm.get('currencyCode')?.value;
    const currency = this.currencies.find(c => c.code === currencyCode);
    return currency?.symbol || '';
  }

  resetForm(): void {
    this.transactionForm.reset();
    if (this.currencies.length > 0) {
      this.transactionForm.patchValue({ currencyCode: this.currencies[0].code });
    }
    this.changeDue = 0;
    this.breakdown = [];
    this.calculated = false;
  }
}