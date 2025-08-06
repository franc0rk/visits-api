import { Router } from 'express';
import { createVisit, getVisitById } from './visit.controller';
import { createVisitSchema } from './visit.validation';
import { validateRequest } from '../../../middlewares/validateRequest';

const router = Router();

router.post('/', validateRequest(createVisitSchema), createVisit);
router.get('/:id', getVisitById);
// router.put('/:id', updateVisit);
// router.delete('/:id', deleteVisit);
// router.get('/', getAllVisits);

export default router;
