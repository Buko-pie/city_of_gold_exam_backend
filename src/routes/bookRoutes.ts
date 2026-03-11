import { Router, Request, Response } from 'express'
import { BookService } from '../services/BookService.js'
import { ApiResponse, PaginatedResponse } from '../types/index.js'

const router = Router()
const bookService = new BookService()

// GET /api/books - Fetch paginated books
router.get('/', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const search = req.query.search as string || null;
    const { books, pagination } = await bookService.getBooks(page, search)

    const response: PaginatedResponse<any> = {
      success: true,
      data: books,
      pagination,
      timestamp: new Date().toISOString()
    }

    res.json(response)
  } catch (error: any) {
    res.status(500).json({
      success: false,
      data: [],
      error: error.message,
      timestamp: new Date().toISOString()
    })
  }
})

// GET /api/books/:id - Fetch book details
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const book = await bookService.getBookById(req.params.id)

    if (!book) {
      return res.status(404).json({
        success: false,
        data: null,
        error: 'Book not found',
        timestamp: new Date().toISOString()
      })
    }

    const response: ApiResponse<any> = {
      success: true,
      data: book,
      timestamp: new Date().toISOString()
    }

    res.json(response)
  } catch (error: any) {
    res.status(500).json({
      success: false,
      data: null,
      error: error.message,
      timestamp: new Date().toISOString()
    })
  }
})

export default router
