import { drizzle } from 'drizzle-orm/postgres-js';
import { seed, reset } from 'drizzle-seed';
import * as schema from './schema';

const db = drizzle({ connection: { url: process.env.DATABASE_URL } });

async function main() {
  console.log('clearing existing data...');
  await reset(db, { ...schema });

  console.log('seeding new data...');
  await seed(db, { ...schema }, { count: 10 });

  console.log('done');
}

main();
