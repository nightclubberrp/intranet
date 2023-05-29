import type { Pool } from 'mysql2/promise';
import type { Rcon } from 'rcon-client';

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            MYSQL_HOST: string;
            MYSQL_DATABASE: string;
            MYSQL_USERNAME: string;
            MYSQL_PASSWORD: string;
            MYSQL_PORT: string;

            SECRET: string;

            SERVER_HOST: string;

            RCON_HOST: string;
            RCON_PASSWORD: string;
            RCON_PORT: string;
        }
    }

    namespace Express {
        interface Request {
            rcon: Rcon;
            db: Pool;
        }
    }
}

export { };