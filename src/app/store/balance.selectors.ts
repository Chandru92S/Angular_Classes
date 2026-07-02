import { createFeatureSelector } from '@ngrx/store';

export const selectBalance =
createFeatureSelector<number>('balance');