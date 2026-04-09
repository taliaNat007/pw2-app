// src/helpers/index.ts

import { Application } from 'express';
import { dateFormat } from './date.helper';
import { moneyFormat } from './money.helpers'; // <- novo helper

const helpers: Record<string, unknown> = {
  dateFormat,
  moneyFormat // <- adicionar aqui
};

export const registerHelpers = (app: Application): void => {
  Object.assign(app.locals, helpers);
};