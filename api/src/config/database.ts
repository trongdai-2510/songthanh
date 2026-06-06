import type { Knex } from 'knex';

import { getEnv } from './env';

export function createDatabaseConfig(): Knex.Config {
  const env = getEnv();

  return {
    client: 'pg',
    connection: {
      host: env.database.host,
      port: env.database.port,
      database: env.database.name,
      user: env.database.user,
      password: env.database.password,
      ssl: env.database.ssl ? { rejectUnauthorized: false } : false
    },
    pool: {
      min: 0,
      max: 10
    }
  };
}
