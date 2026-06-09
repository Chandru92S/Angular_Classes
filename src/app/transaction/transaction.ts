import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transaction',
  imports: [FormsModule],
  templateUrl: './transaction.html',
  styleUrl: './transaction.css',
})
export class Transaction {

  amount: number = 0;

  transactions = [
    { type: 'Deposit', amount: 100 },
    { type: 'Withdrawal', amount: 50 },
    { type: 'Deposit', amount: 200 },
  ];

  @Output() balanceChange = new EventEmitter<number>();

  deposit(){
    this.balanceChange.emit(this.amount); // Emit a positive value for deposit
  }

}
