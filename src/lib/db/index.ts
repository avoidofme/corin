import { drizzle } from 'drizzle-orm/postgres-js';
import * as schema from './schema.ts';

export const db = drizzle({ connection: { url: process.env.DATABASE_URL }, schema });
