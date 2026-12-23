import { prisma } from '../prisma.js';
import { HttpError } from '../middleware/http-error.js';

const MAX_INT = 2147483647;

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > MAX_INT) {
    throw new HttpError(400, 'id must be a positive whole number');
  }
  return id;
}

function parseText(value, field, maxLength) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new HttpError(400, `${field} is required`);
  }
  const text = value.trim();
  if (text.length > maxLength) {
    throw new HttpError(400, `${field} must be ${maxLength} characters or fewer`);
  }
  return text;
}

// Picks only the known fields, so a request cannot set id or createdAt.
function parseCustomer(body) {
  const { name, email, phone } = body ?? {};
  const data = {
    name: parseText(name, 'name', 100),
    email: parseText(email, 'email', 191),
    phone: phone == null || phone === '' ? null : parseText(phone, 'phone', 20),
  };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new HttpError(400, 'email is not valid');
  }
  return data;
}

export function listCustomers() {
  return prisma.customer.findMany({ orderBy: { id: 'desc' } });
}

export async function getCustomer(id) {
  const customer = await prisma.customer.findUnique({ where: { id: parseId(id) } });
  if (!customer) throw new HttpError(404, 'Record not found');
  return customer;
}

export async function createCustomer(body) {
  return prisma.customer.create({ data: parseCustomer(body) });
}

export async function updateCustomer(id, body) {
  return prisma.customer.update({ where: { id: parseId(id) }, data: parseCustomer(body) });
}

export async function deleteCustomer(id) {
  await prisma.customer.delete({ where: { id: parseId(id) } });
}
