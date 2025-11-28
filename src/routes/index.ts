import { Express } from 'express';
import { status } from './status';
import { consignment } from './consignment';

export const routes = (app: Express) => {
    status(app);
    consignment(app);
};
