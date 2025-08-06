import { Router } from 'express';
import visitRoutes from './visit.routes';

const router = Router();

router.use('/', visitRoutes);

export default router;
