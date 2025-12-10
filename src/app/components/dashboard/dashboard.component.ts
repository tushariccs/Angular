import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { AccountService, Transaction } from '../../services/account.service';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterModule],
  template: `
    <div class="dashboard-container">
      <h2>Welcome, {{ username }}!</h2>

      <div class="balance-card">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Current Balance</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h1 class="balance">\${{ balance | number:'1.2-2' }}</h1>
          </mat-card-content>
          <mat-card-actions>
            <button mat-raised-button color="primary" routerLink="/transfer">Transfer Money</button>
            <button mat-button routerLink="/transactions">View History</button>
          </mat-card-actions>
        </mat-card>
      </div>

      <div class="recent-transactions">
        <h3>Recent Transactions</h3>
        <mat-card *ngFor="let t of recentTransactions" class="transaction-item">
          <div class="transaction-details">
            <span class="date">{{ t.date | date }}</span>
            <span class="description">{{ t.description }}</span>
          </div>
          <span class="amount" [ngClass]="{'credit': t.type === 'credit', 'debit': t.type === 'debit'}">
            {{ t.type === 'credit' ? '+' : '-' }} \${{ t.amount | number:'1.2-2' }}
          </span>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    .balance-card mat-card {
      text-align: center;
      padding: 20px;
      margin-bottom: 20px;
    }
    .balance {
      font-size: 3em;
      color: #3f51b5;
      margin: 20px 0;
    }
    .transaction-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      margin-bottom: 10px;
    }
    .transaction-details {
      display: flex;
      flex-direction: column;
    }
    .date {
      font-size: 0.8em;
      color: #757575;
    }
    .amount {
      font-weight: bold;
    }
    .credit { color: green; }
    .debit { color: red; }
  `]
})
export class DashboardComponent implements OnInit {
  balance = 0;
  recentTransactions: Transaction[] = [];
  username: string | null = '';

  constructor(private accountService: AccountService, private authService: AuthService) {}

  ngOnInit() {
    this.username = this.authService.getUsername();
    this.accountService.getBalance().subscribe(b => this.balance = b);
    this.accountService.getTransactions().subscribe(t => {
      this.recentTransactions = t.slice(0, 3); // Show top 3
    });
  }
}
