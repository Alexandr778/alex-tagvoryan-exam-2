import createError from 'http-errors';

const notFound = (req, res, next) => {
  next(createError(404, 'Not Found'));
};

const errors = (err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message,
    errors: err.errors || null
  });
};

export default { notFound, errors };