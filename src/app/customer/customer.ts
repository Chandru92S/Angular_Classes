import { Component } from '@angular/core';

@Component({
  selector: 'app-customer',
  imports: [],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer {

  name = 'Chandru';
  customerid = 'chandru123';
  city = 'Chennai';

  accountType = 'Savings';

}
