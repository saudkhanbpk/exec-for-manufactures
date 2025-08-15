import type { PoolConfig } from 'pg';

export const pgPoolConfig: PoolConfig = {
    database: process.env.DB_NAME || 'opexflow',
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    port: parseInt(process.env.DB_PORT || '5432'),
    max: parseInt(process.env.DB_MAX_CONNECTIONS || '10'),
};
