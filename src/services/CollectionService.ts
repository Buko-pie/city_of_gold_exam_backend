import { Collection } from '../types/index.js'
import { v4 as uuidv4 } from 'crypto'

export class CollectionService {
  private collections: Map<string, Collection> = new Map()

  createCollection(name: string): Collection {
    const id = Math.random().toString(36).substr(2, 9)
    const now = new Date().toISOString()
    const collection: Collection = {
      id,
      name,
      bookIds: [],
      createdAt: now,
      updatedAt: now
    }
    this.collections.set(id, collection)
    return collection
  }

  getCollections(): Collection[] {
    return Array.from(this.collections.values())
  }

  getCollectionById(id: string): Collection | null {
    return this.collections.get(id) || null
  }

  addBookToCollection(collectionId: string, bookId: string): Collection | null {
    const collection = this.collections.get(collectionId)
    if (!collection) return null

    if (!collection.bookIds.includes(bookId)) {
      collection.bookIds.push(bookId)
      collection.updatedAt = new Date().toISOString()
    }
    return collection
  }

  removeBookFromCollection(collectionId: string, bookId: string): Collection | null {
    const collection = this.collections.get(collectionId)
    if (!collection) return null

    collection.bookIds = collection.bookIds.filter(id => id !== bookId)
    collection.updatedAt = new Date().toISOString()
    return collection
  }

  deleteCollection(collectionId: string): boolean {
    return this.collections.delete(collectionId)
  }
}
