const path = require("path");

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://champaweb:admin@localhost:5432/champa_test";

const isLocal =
  connectionString.includes("localhost") ||
  connectionString.includes("127.0.0.1") ||
  connectionString.includes("@postgres:");

const dbConfig = {
  client: "pg",
  connection: {
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false },
  },
  pool: {
    min: 1,
    max: 5,
  },
  migrations: {
    directory: path.join(__dirname, "database/migrations"),
    tableName: "knex_migrations",
  },
  seeds: {
    directory: path.join(__dirname, "database/seeds"),
  },
};

// Đảm bảo dù Knex trích xuất trực tiếp hay qua key môi trường nào cũng có sẵn `client: "pg"`
module.exports = {
  client: "pg",
  ...dbConfig,
  development: dbConfig,
  test: dbConfig,
  production: dbConfig,
};