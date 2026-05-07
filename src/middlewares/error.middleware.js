export function errorMiddleware(err, req, res, next) {
  const status = err.status ?? err.statusCode ?? 500;
  res.status(status).json({ error: err.message ?? 'Internal Server Error' });
}
