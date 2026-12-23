import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { config } from './config.js';

const url = new URL(config.databaseUrl);

const adapter = new PrismaMariaDb({
  host: url.hostname,
  port: Number(url.port) || 3306,
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  database: url.pathname.slice(1),
  // Needed for MySQL 8's default login method on a non-TLS connection.
  allowPublicKeyRetrieval: true,
  // The pool tries twice, so an unreachable database fails after about 10 seconds.
  acquireTimeout: 5000,
});

export const prisma = new PrismaClient({ adapter });
