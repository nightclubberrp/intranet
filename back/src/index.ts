import dotenv from 'dotenv';
dotenv.config();

import cookieSession from 'cookie-session';
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';

import rcon from './middlewares/rcon';
import db from './middlewares/db';
import api from './routes';

const app = express();

app.set('trust proxy', true);

app.use(morgan('dev'));

app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieSession({
    name: 's.id',
    keys: [process.env.SECRET],
    maxAge: 864e6
}));

app.use((req, res, next) => {
    res.removeHeader('X-Powered-By');
    next();
});

app.use(db/* , rcon */);
app.use('/', api);

app.listen(process.env.PORT || 3001, () => {
    console.log('Listening on port :' + (process.env.PORT || 3001));
});