import createError from 'http-errors';
import Users from '../models/users.js';

export default (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token) throw createError(401);

    const data = Users.decrypt(token);
    if (!data?.userId) throw createError(401);

    req.userId = data.userId;
    next();
  } catch (e) {
    next(createError(401));
  }
};