import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from "./user/user";
import { CommonModule } from '@angular/common';
import { Login } from './login/login';
import { FormsModule } from '@angular/forms';
import { Customer } from './customer/customer';
import { Account } from './account/account';
import { Transaction } from './transaction/transaction';

@Component({
   selector: 'app-root',
  standalone: true,
  imports: [ Account, Transaction, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Student_app');

  balance = 0;

  updateBalance(amount: number) {
    this.balance += amount;
  }

}
