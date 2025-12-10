import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Transaction {
  id: number;
  date: Date;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private balanceSubject = new BehaviorSubject<number>(1000); // Initial mock balance
  private transactionsSubject = new BehaviorSubject<Transaction[]>([
    { id: 1, date: new Date('2023-10-01'), amount: 500, type: 'credit', description: 'Salary Deposit' },
    { id: 2, date: new Date('2023-10-05'), amount: 50, type: 'debit', description: 'Grocery Store' },
    { id: 3, date: new Date('2023-10-10'), amount: 200, type: 'debit', description: 'Electric Bill' }
  ]);

  constructor() { }

  getBalance(): Observable<number> {
    return this.balanceSubject.asObservable();
  }

  getTransactions(): Observable<Transaction[]> {
    return this.transactionsSubject.asObservable();
  }

  transfer(amount: number, recipient: string): boolean {
    const currentBalance = this.balanceSubject.value;
    if (amount > currentBalance) {
      return false; // Insufficient funds
    }

    // Deduct from balance
    const newBalance = currentBalance - amount;
    this.balanceSubject.next(newBalance);

    // Add transaction
    const currentTransactions = this.transactionsSubject.value;
    const newTransaction: Transaction = {
      id: currentTransactions.length + 1,
      date: new Date(),
      amount: amount,
      type: 'debit',
      description: `Transfer to ${recipient}`
    };
    this.transactionsSubject.next([newTransaction, ...currentTransactions]);

    return true;
  }
}
