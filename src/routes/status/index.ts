import { get } from './get';
import { Express } from 'express';

export const status = (app: Express) => {
    app.get('/status', get);
}