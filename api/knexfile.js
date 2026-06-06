const { config } = require('dotenv');

config({ path: '.env' });

function parseInteger(value, fallback) {
  if (!value) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function parseBoolean(value, fallback = false) {
  if (!value) {
    return fallback;
  }

  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}

const baseConfig = {
  client: 'pg',
  connection: {
    host: process.env.DATABASE_HOST || '127.0.0.1',
    port: parseInteger(process.env.DATABASE_PORT, 5432),
    database: process.env.DATABASE_NAME || 'song_thanh',
    user: process.env.DATABASE_USER || 'postgres',
    password: process.env.DATABASE_PASSWORD || 'postgres',
    ssl: parseBoolean(process.env.DATABASE_SSL, false)
      ? { rejectUnauthorized: false }
      : false
  },
  migrations: {
    directory: './migrations'
  },
  seeds: {
    directory: './seeds'
  }
};

module.exports = {
  development: baseConfig,
  test: baseConfig,
  production: baseConfig
};
