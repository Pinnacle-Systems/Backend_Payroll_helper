import { Router } from 'express';
import * as customerController from '../controllers/customer.controller.js';

export const customerRoutes = Router();

customerRoutes.get('/', customerController.list);
customerRoutes.get('/:id', customerController.getOne);
customerRoutes.post('/', customerController.create);
customerRoutes.put('/:id', customerController.update);
customerRoutes.delete('/:id', customerController.remove);
