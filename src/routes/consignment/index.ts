import { create } from './create';
import { Express } from 'express';

export const consignment = (app: Express) => {
    app.post('/consignment{/:integrationId}', create);
}