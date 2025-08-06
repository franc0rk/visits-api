import { Request, Response, NextFunction } from 'express';

export const userHandler = (req: Request, res: Response, next: NextFunction) => {
  const hardcodedUserId = 1;
  req.body.userId = hardcodedUserId;
  next();
};
