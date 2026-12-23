import { Router } from 'express';
import { getHealth } from '../controllers/health.controller.js';
import { customerRoutes } from './customer.routes.js';

export const routes = Router();

routes.get('/health', getHealth);
routes.use('/customers', customerRoutes);
