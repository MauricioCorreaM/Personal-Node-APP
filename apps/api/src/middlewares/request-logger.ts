import { Request, Response, NextFunction } from "express";

const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`Method: ${req.method} - URL: ${req.originalUrl}`);
  next();
};

export default requestLogger;