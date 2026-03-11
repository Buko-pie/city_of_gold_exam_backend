import { Book, PaginationMeta } from '../types/index.js'
import { mockBooks } from '../data/mockBooks.js'

export class BookService {
  private books: Book[] = mockBooks

  getBooks(page: number = 1, limit: number = 10): { books: Book[]; pagination: PaginationMeta } {
    const totalItems = this.books.length
    const totalPages = Math.ceil(totalItems / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit

    const books = this.books.slice(startIndex, endIndex)

    return {
      books,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        itemsPerPage: limit
      }
    }
  }

  getBookById(id: string): Book | null {
    return this.books.find(book => book.id === id) || null
  }

  getRelatedBooks(bookId: string, limit: number = 5): Book[] {
    const book = this.getBookById(bookId)
    if (!book) return []

    return this.books
      .filter(b => b.id !== bookId)
      .filter(b => 
        b.author === book.author || 
        b.genre.some(g => book.genre.includes(g))
      )
      .slice(0, limit)
  }
}
