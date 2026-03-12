import { Router, Request, Response } from 'express';
import { favoriteService } from '../services/FavoriteService.js';
import { ApiResponse, PaginatedResponse } from '../types/index.js';

const router = Router();



// POST /api/favorites - Add book to favorites
router.post('/', async (req: Request, res: Response) => {
  try {
    const { userId, bookId, title, author } = req.body;

    if (!bookId || !title || !author) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: bookId, title, author',
        timestamp: new Date().toISOString()
      });
    }

    const favorite = await favoriteService.addFavorite(userId, parseInt(bookId), title, author);
    console.log("ADDED!");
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

// GET /api/favorites - Get user's favorite books
router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId as string;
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

// DELETE /api/favorites/:bookId - Remove book from favorites
router.delete('/:bookId', async (req: Request, res: Response) => {
  try {
    const bookId = parseInt(req.params.bookId);
    const userId = req.query.userId as string;
    console.log("DELETTING");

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

// GET /api/favorites/:bookId/check - Check if book is favorited
router.get('/:bookId/check', async (req: Request, res: Response) => {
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

router.post('/user/getOrCreate', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: sessionId',
        timestamp: new Date().toISOString()
      });
    }

    const user = await favoriteService.getOrCreateUser(sessionId);

    const response: ApiResponse<any> = {
      success: true,
      data: user,
      timestamp: new Date().toISOString()
    };

    res.status(200).json(response);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
})

export default router;
