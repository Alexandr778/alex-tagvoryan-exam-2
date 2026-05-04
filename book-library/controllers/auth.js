import createError from 'http-errors';
import Users from '../models/users.js';

export const register = async (req, res, next) => {
  try {
    const { username, email, password, age } = req.body;

    const exists = await Users.checkEmailUnique(email);
    if (exists) {
      throw createError(422, 'Email is already in use!');
    }

    const hashed = Users.hashPassword(password);

    const user = await Users.create({
      username,
      email,
      password: hashed,
      age
    });

    delete user.password;

    res.json({
      message: 'User registered successfully',
      user
    });
  } catch (e) {
    next(e);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await Users.findByEmail(email);
    if (!user) throw createError(401, 'Invalid credentials');

    const hashed = Users.hashPassword(password);
    if (user.password !== hashed) {
      throw createError(401, 'Invalid credentials');
    }

    const token = Users.encrypt({ userId: user.id });

    delete user.password;

    res.json({ token, user });
  } catch (e) {
    next(e);
  }
};

export const profile = async (req, res, next) => {
  try {
    const user = await Users.findById(req.userId);
    res.json({ user });
  } catch (e) {
    next(e);
  }
};