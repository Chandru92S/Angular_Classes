import { Component, signal } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';

import * as BalanceActions from './store/balance.actions';
import { selectBalance } from './store/balance.selectors';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html'
})
export class App {

  student = signal({
    id : '', name: '', email: ''
  });
  save(){
    console.log(this.student());
  }


}