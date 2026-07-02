import { createAction } from '@ngrx/store';

export const deposit = createAction('[Bank] Deposit');

export const withdraw = createAction('[Bank] Withdraw');

export const reset = createAction('[Bank] Reset');