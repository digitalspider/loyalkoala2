// Update with your config settings.
import path from 'node:path';
const __dirname = import.meta.dirname;

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
export default {
  migrations: {
    directory: path.join(__dirname, 'db/migrations'),
    tableName: 'knex_migrations'
  },
  seeds: {
    directory: path.join(__dirname, 'db/seeds')
  },

  development: {
    client: 'postgresql',
    connection: {
      host:     'localhost',
      user:     'admin',
      password: 'password',
      database: 'db',
    }
  },

  staging: {
    client: 'postgresql',
    connection: {
      host:     'localhost',
      user:     'admin',
      password: 'password',
      database: 'db',
    },
    pool: {
      min: 2,
      max: 10
    },
  },

  production: {
    client: 'postgresql',
    connection: {
      host:     'localhost',
      user:     'admin',
      password: 'password',
      database: 'db'
    },
    pool: {
      min: 2,
      max: 10
    },
  }

};
