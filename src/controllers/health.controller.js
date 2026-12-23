import { prisma } from '../prisma.js';

export async function getHealth(req, res) {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    console.error('Database check failed. Check that MySQL is running and DATABASE_URL in .env is correct.', err.message);
    res.status(503).json({ status: 'error', database: 'disconnected' });
  }
}
