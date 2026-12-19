import { ZodError } from 'zod';

export function errorHandler(err, _req, res, _next) {
  const isProd = process.env.NODE_ENV === 'production';

  if (err instanceof ZodError) {
    return res.status(400).json({
      message: err.errors[0]?.message || 'Invalid input provided.',
      errors: err.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
    });
  }

  if (err?.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'record';
    return res.status(409).json({
      message: `A record with this ${field} already exists.`,
    });
  }

  if (err?.name === 'ValidationError' || err?.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid data format.' });
  }

  const status = err.statusCode || 500;
  if (!isProd || status >= 500) {
    console.error(`[API Error] ${status}:`, err.message, isProd ? '' : err.stack);
  }

  return res.status(status).json({
    message: status >= 500 && isProd ? 'An internal server error occurred.' : err.message || 'Request failed.',
  });
}
