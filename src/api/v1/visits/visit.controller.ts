import { Request, Response } from 'express';
import { VisitService } from '../../../services/VisitService';

const visitService = new VisitService();

export const createVisit = async (req: Request, res: Response) => {
  try {
    const visit = await visitService.createVisit(req.body);
    res.status(201).json(visit);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create visit' });
  }
};

export const getVisitById = async (req: Request, res: Response) => {
  try {
    const visit = await visitService.getVisitById(Number(req.params.id));
    if (!visit) return res.status(404).json({ error: 'Visit not found' });
    res.json(visit);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch visit' });
  }
};
