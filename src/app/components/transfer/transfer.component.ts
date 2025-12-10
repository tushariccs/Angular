import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../services/account.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatInputModule, MatFormFieldModule, FormsModule],
  template: `
    <div class="transfer-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Transfer Money</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form (ngSubmit)="onTransfer()">
            <mat-form-field appearance="fill" class="full-width">
              <mat-label>Recipient Name</mat-label>
              <input matInput [(ngModel)]="recipient" name="recipient" required>
            </mat-form-field>

            <mat-form-field appearance="fill" class="full-width">
              <mat-label>Amount</mat-label>
              <input matInput type="number" [(ngModel)]="amount" name="amount" required min="1">
            </mat-form-field>

            <p *ngIf="errorMessage" class="error">{{ errorMessage }}</p>

            <div class="actions">
              <button mat-button type="button" (click)="onCancel()">Cancel</button>
              <button mat-raised-button color="primary" type="submit" [disabled]="!recipient || !amount || amount <= 0">Transfer</button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .transfer-container {
      display: flex;
      justify-content: center;
      padding-top: 50px;
    }
    mat-card {
      width: 500px;
      padding: 20px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 10px;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 20px;
    }
    .error {
      color: red;
      margin-top: 10px;
    }
  `]
})
export class TransferComponent {
  recipient = '';
  amount: number | null = null;
  errorMessage = '';

  constructor(private accountService: AccountService, private router: Router) {}

  onTransfer() {
    if (this.recipient && this.amount && this.amount > 0) {
      const success = this.accountService.transfer(this.amount, this.recipient);
      if (success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Insufficient funds';
      }
    }
  }

  onCancel() {
    this.router.navigate(['/dashboard']);
  }
}
