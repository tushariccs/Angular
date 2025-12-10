import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { AccountService, Transaction } from '../../services/account.service';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule],
  template: `
    <div class="transactions-container">
      <h2>Transaction History</h2>
      <mat-card>
        <table mat-table [dataSource]="transactions" class="full-width-table">

          <ng-container matColumnDef="date">
            <th mat-header-cell *matHeaderCellDef> Date </th>
            <td mat-cell *matCellDef="let element"> {{element.date | date}} </td>
          </ng-container>

          <ng-container matColumnDef="description">
            <th mat-header-cell *matHeaderCellDef> Description </th>
            <td mat-cell *matCellDef="let element"> {{element.description}} </td>
          </ng-container>

          <ng-container matColumnDef="amount">
            <th mat-header-cell *matHeaderCellDef> Amount </th>
            <td mat-cell *matCellDef="let element" [ngClass]="{'credit': element.type === 'credit', 'debit': element.type === 'debit'}">
              {{ element.type === 'credit' ? '+' : '-' }} \${{element.amount | number:'1.2-2'}}
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </mat-card>
    </div>
  `,
  styles: [`
    .transactions-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    .full-width-table {
      width: 100%;
    }
    .credit { color: green; }
    .debit { color: red; }
  `]
})
export class TransactionsComponent implements OnInit {
  displayedColumns: string[] = ['date', 'description', 'amount'];
  transactions: Transaction[] = [];

  constructor(private accountService: AccountService) {}

  ngOnInit() {
    this.accountService.getTransactions().subscribe(t => this.transactions = t);
  }
}
