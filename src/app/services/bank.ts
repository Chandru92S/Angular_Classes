import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Bank {

  accounts = signal([
    {name: "Chandru", balance: 15000},
    {name:"Ravi",balance : 10000}]);

    deposit(index: number, amount: number){
      this.accounts.update(list => list.map((acc, i)=> i === index ? {...acc, balance: acc.balance + amount}: acc));
    }


  // http = inject(HttpClient);

  // url = 'http://localhost:3000/accounts';

  // getAccounts() {
  //   return this.http.get(this.url);
  // }

  // addAccount(account: any) {
  //   return this.http.post(this.url, account);
  // }

  // updateAccount(id: number, account: any) {
  //   return this.http.put(`${this.url}/${id}`, account);
  // }

  // deleteAccount(id: number) {
  //   return this.http.delete(`${this.url}/${id}`);
  // }



}
