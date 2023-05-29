import type { RequestHandler } from 'express';
import { createPool } from 'mysql2/promise';

const db = createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USERNAME,
    port: Number(process.env.MYSQL_PORT),
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});
console.log('Connected to MySQL');

const database: RequestHandler = (req, res, next) => {
    req.db = db;
    next();
};

export default database;