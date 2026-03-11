import { Book, Filter } from '../types/index.js'
import { mockBooks } from '../data/mockBooks.js'

export class SearchService {
  private books: Book[] = mockBooks

  search(query: string, filters: Filter[] = []): Book[] {
    let results = this.books

    // Apply text search
    if (query && query.trim()) {
      const lowerQuery = query.toLowerCase()
      results = results.filter(book =>
        book.title.toLowerCase().includes(lowerQuery) ||
        book.author.toLowerCase().includes(lowerQuery) ||
        book.description.toLowerCase().includes(lowerQuery)
      )
    }

    // Apply filters with AND logic
    for (const filter of filters) {
      results = this.applyFilter(results, filter)
    }

    return results
  }

  private applyFilter(books: Book[], filter: Filter): Book[] {
    switch (filter.type) {
      case 'genre':
        return books.filter(book => book.genre.includes(filter.value))
      case 'author':
        return books.filter(book => book.author.toLowerCase() === filter.value.toLowerCase())
      case 'year':
        return books.filter(book => {
          const year = new Date(book.publicationDate).getFullYear()
          return year.toString() === filter.value
        })
      default:
        return books
    }
  }

  filterByGenre(books: Book[], genre: string): Book[] {
    return books.filter(book => book.genre.includes(genre))
  }

  filterByAuthor(books: Book[], author: string): Book[] {
    return books.filter(book => book.author.toLowerCase() === author.toLowerCase())
  }

  sortBooks(books: Book[], sortBy: 'rating' | 'title' | 'date' = 'rating'): Book[] {
    const sorted = [...books]
    switch (sortBy) {
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating)
      case 'title':
        return sorted.sort((a, b) => a.title.localeCompare(b.title))
      case 'date':
        return sorted.sort((a, b) => 
          new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()
        )
      default:
        return sorted
    }
  }
}
