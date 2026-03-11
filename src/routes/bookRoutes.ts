import { Router, Request, Response } from 'express'
import { BookService } from '../services/BookService.js'
import { ApiResponse, PaginatedResponse } from '../types/index.js'

const router = Router()
const bookService = new BookService()

// GET /api/books - Fetch paginated books
router.get('/', (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 10

    const { books, pagination } = bookService.getBooks(page, limit)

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
router.get('/:id', (req: Request, res: Response) => {
  try {
    const book = bookService.getBookById(req.params.id)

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

// GET /api/books/related/:id - Fetch related books
router.get('/related/:id', (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 5
    const relatedBooks = bookService.getRelatedBooks(req.params.id, limit)

    const response: ApiResponse<any> = {
      success: true,
      data: relatedBooks,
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
