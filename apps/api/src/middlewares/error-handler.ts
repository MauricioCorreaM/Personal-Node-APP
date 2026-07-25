import type { ErrorRequestHandler } from "express";

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (
    err.type === 'entity.parse.failed' &&
    err.status === 400
  ) {
    return res.status(400).json({ status: 'error', message: err.message });
  }

  res.status(500).json({ status: 'error', message: 'Internal Server Error' });
}

export default errorHandler;