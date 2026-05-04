import createError from 'http-errors';
import Books from '../models/books.js';

export const getAll = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const { books, total } = await Books.findAll(req.userId, page, limit);

    res.json({
      books,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (e) {
    next(e);
  }
};

export const create = async (req, res, next) => {
  try {
    const { title, author, year, genre } = req.body;

    const book = await Books.create({
      title,
      author,
      year,
      genre,
      userId: req.userId
    });

    res.json({
      message: 'Book added successfully',
      book
    });
  } catch (e) {
    next(e);
  }
};

export const update = async (req, res, next) => {
  try {
    const book = await Books.update(
      req.params.id,
      req.userId,
      req.body
    );

    if (!book) throw createError(404, 'Book not found');

    res.json({
      message: 'Book updated successfully',
      book
    });
  } catch (e) {
    next(e);
  }
};

export const deleteBook = async (req, res, next) => {
  try {
    const success = await Books.deleteBook(
      req.params.id,
      req.userId
    );

    if (!success) throw createError(404, 'Book not found');

    res.json({
      message: 'Book deleted successfully'
    });
  } catch (e) {
    next(e);
  }
};