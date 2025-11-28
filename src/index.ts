import express from 'express';
import { routes } from './routes';

const app = express();

app.listen(process.env.PORT || 8080, () => {
    console.log(`Listening on port ${process.env.PORT || 8080}!`);
    routes(app);
});