import { Router, Request, Response } from 'express'
import { CollectionService } from '../services/CollectionService.js'
import { ApiResponse } from '../types/index.js'

const router = Router()
const collectionService = new CollectionService()

// GET /api/collections - Fetch user collections
router.get('/', (req: Request, res: Response) => {
  try {
    const collections = collectionService.getCollections()
    const response: ApiResponse<any> = {
      success: true,
      data: collections,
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

// POST /api/collections - Create collection
router.post('/', (req: Request, res: Response) => {
  try {
    const { name } = req.body

    if (!name || typeof name !== 'string') {
      return res.status(400).json({
        success: false,
        data: null,
        error: 'Collection name is required',
        timestamp: new Date().toISOString()
      })
    }

    const collection = collectionService.createCollection(name)
    const response: ApiResponse<any> = {
      success: true,
      data: collection,
      timestamp: new Date().toISOString()
    }
    res.status(201).json(response)
  } catch (error: any) {
    res.status(500).json({
      success: false,
      data: null,
      error: error.message,
      timestamp: new Date().toISOString()
    })
  }
})

// DELETE /api/collections/:id - Delete collection
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const deleted = collectionService.deleteCollection(req.params.id)

    if (!deleted) {
      return res.status(404).json({
        success: false,
        data: null,
        error: 'Collection not found',
        timestamp: new Date().toISOString()
      })
    }

    const response: ApiResponse<any> = {
      success: true,
      data: { id: req.params.id },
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

// POST /api/collections/:id/books - Add book to collection
router.post('/:id/books', (req: Request, res: Response) => {
  try {
    const { bookId } = req.body

    if (!bookId) {
      return res.status(400).json({
        success: false,
        data: null,
        error: 'Book ID is required',
        timestamp: new Date().toISOString()
      })
    }

    const collection = collectionService.addBookToCollection(req.params.id, bookId)

    if (!collection) {
      return res.status(404).json({
        success: false,
        data: null,
        error: 'Collection not found',
        timestamp: new Date().toISOString()
      })
    }

    const response: ApiResponse<any> = {
      success: true,
      data: collection,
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

// DELETE /api/collections/:id/books/:bookId - Remove book from collection
router.delete('/:id/books/:bookId', (req: Request, res: Response) => {
  try {
    const collection = collectionService.removeBookFromCollection(req.params.id, req.params.bookId)

    if (!collection) {
      return res.status(404).json({
        success: false,
        data: null,
        error: 'Collection not found',
        timestamp: new Date().toISOString()
      })
    }

    const response: ApiResponse<any> = {
      success: true,
      data: collection,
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
