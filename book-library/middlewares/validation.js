// middlewares/validation.js
import createError from 'http-errors';
import _ from 'lodash';

export default (schema, path = 'body') => {
  return (req, res, next) => {
    try {
      const { error } = schema.validate(req[path], { abortEarly: false });

      if (error) {
        const errors = {};

        error.details.forEach(err => {
          const field = err.path.join('.');
          const message = err.message.replace(/["]/g, '');
          _.set(errors, field, message);
        });

        return next(createError(422, {
          message: 'Validation error',
          errors
        }));
      }

      next();
    } catch (e) {
      next(e);
    }
  };
};