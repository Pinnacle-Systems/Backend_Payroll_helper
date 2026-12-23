import * as customerService from '../services/customer.service.js';

// Express 5 passes errors from async functions to the error handler, so no try/catch is needed.

export async function list(req, res) {
  res.json(await customerService.listCustomers());
}

export async function getOne(req, res) {
  res.json(await customerService.getCustomer(req.params.id));
}

export async function create(req, res) {
  res.status(201).json(await customerService.createCustomer(req.body));
}

export async function update(req, res) {
  res.json(await customerService.updateCustomer(req.params.id, req.body));
}

export async function remove(req, res) {
  await customerService.deleteCustomer(req.params.id);
  res.json({ message: 'Deleted' });
}
