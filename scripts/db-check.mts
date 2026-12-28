// Checks that the database in .env.local answers. Run: npm run db:check
import nextEnv from "@next/env";
import postgres from "postgres";

nextEnv.loadEnvConfig(process.cwd());

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing. Copy .env.example to .env.local.");
  process.exit(1);
}

const sql = postgres(url, { max: 1, connect_timeout: 5 });
try {
  const [row] = await sql`select current_database() as db, version() as version`;
  console.log(`Connected to "${row.db}": ${String(row.version).split(",")[0]}`);
} catch (error) {
  console.error("Could not connect. Is the container running? Try: npm run db:up");
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await sql.end();
}
