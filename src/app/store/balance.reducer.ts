import { createReducer, on } from '@ngrx/store';
import * as BalanceActions from './balance.actions';

export const initialState = 10000;

export const balanceReducer = createReducer(

  initialState,

  on(BalanceActions.deposit, state => state + 1000),

  on(BalanceActions.withdraw, state => state - 500),

  on(BalanceActions.reset, state => 10000)

);