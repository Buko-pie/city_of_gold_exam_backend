import { Router, Request, Response } from 'express';
import { favoriteService } from '../services/FavoriteService.js';
import { ApiResponse, PaginatedResponse } from '../types/index.js';

const router = Router();

// Middleware to extract userId from cookies
const extractUserId = (req: Request, res: Response, next: Function) => {
  const userId = req.cookies?.userId;
  if (!userId) {
    return res.status(401).json({
      success: false,
      error: 'User ID not found in cookies',
      timestamp: new Date().toISOString()
    });
  }
  (req as any).userId = userId;
  next();
};

// POST /api/favorites - Add book to favorites
router.post('/', extractUserId, async (req: Request, res: Response) => {
  try {
    const { bookId, title, author } = req.body;
    const userId = (req as any).userId;

    if (!bookId || !title || !author) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: bookId, title, author',
        timestamp: new Date().toISOString()
      });
    }

    const favorite = await favoriteService.addFavorite(userId, bookId, title, author);

    const response: ApiResponse<any> = {
      success: true,
      data: favorite,
      timestamp: new Date().toISOString()
    };

    res.status(201).json(response);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// DELETE /api/favorites/:bookId - Remove book from favorites
router.delete('/:bookId', extractUserId, async (req: Request, res: Response) => {
  try {
    const bookId = parseInt(req.params.bookId);
    const userId = (req as any).userId;

    await favoriteService.removeFavorite(userId, bookId);

    const response: ApiResponse<any> = {
      success: true,
      data: { message: 'Favorite removed' },
      timestamp: new Date().toISOString()
    };

    res.json(response);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Favorite not found',
        timestamp: new Date().toISOString()
      });
    }
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// GET /api/favorites - Get user's favorite books
router.get('/', extractUserId, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const favorites = await favoriteService.getUserFavorites(userId);

    const response: ApiResponse<any> = {
      success: true,
      data: favorites,
      timestamp: new Date().toISOString()
    };

    res.json(response);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// GET /api/favorites/:bookId/check - Check if book is favorited
router.get('/:bookId/check', extractUserId, async (req: Request, res: Response) => {
  try {
    const bookId = parseInt(req.params.bookId);
    const userId = (req as any).userId;

    const isFavorite = await favoriteService.isFavorite(userId, bookId);

    const response: ApiResponse<any> = {
      success: true,
      data: { isFavorite },
      timestamp: new Date().toISOString()
    };

    res.json(response);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

export default router;
