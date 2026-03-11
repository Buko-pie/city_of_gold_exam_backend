import { Router, Request, Response } from 'express'
import { SearchService } from '../services/SearchService.js'
import { Filter, ApiResponse } from '../types/index.js'

const router = Router()
const searchService = new SearchService()

// GET /api/search - Advanced search with filters
router.get('/', (req: Request, res: Response) => {
  try {
    const query = (req.query.q as string) || ''
    const filters: Filter[] = []

    // Parse genre filter
    if (req.query.genre) {
      const genres = Array.isArray(req.query.genre) ? req.query.genre : [req.query.genre]
      genres.forEach(genre => {
        filters.push({ type: 'genre', value: genre as string })
      })
    }

    // Parse author filter
    if (req.query.author) {
      filters.push({ type: 'author', value: req.query.author as string })
    }

    // Parse year filter
    if (req.query.year) {
      filters.push({ type: 'year', value: req.query.year as string })
    }

    const results = searchService.search(query, filters)

    const response: ApiResponse<any> = {
      success: true,
      data: results,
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
