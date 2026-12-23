// Logs field names and types only, never values, so the missing endpoint can be built.
function describeBody(body) {
  if (!body || typeof body !== 'object') return '';
  const sample = Array.isArray(body) ? body[0] : body;
  const fields = Object.entries(sample ?? {}).map(([key, value]) => `${key}: ${typeof value}`);
  return ` body${Array.isArray(body) ? '[]' : ''} { ${fields.join(', ')} }`;
}

export function notFound(req, res) {
  console.warn(`NOT BUILT YET: ${req.method} ${req.path}${describeBody(req.body)}`);
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err.code === 'P2025') return res.status(404).json({ message: 'Record not found' });
  if (err.code === 'P2002') return res.status(409).json({ message: 'Record already exists' });

  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? 'Internal server error' : err.message });
}
