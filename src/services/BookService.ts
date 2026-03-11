import { Book, PaginationMeta, Results_Gutendex } from '../types/index.js';
import dotenv from 'dotenv';
dotenv.config();

export class BookService {
  private BASE_URL =  process.env.BOOK_URL_BASE;

  async getBooks(page: number = 1, search: string | null = null): Promise<{ books: Book[]; pagination: PaginationMeta }> {
    try {
      if (!this.BASE_URL) {
        throw new Error("API base URL is not defined");
      }
      let query = `${this.BASE_URL}?page=${page}`;

      if(search){
        query = `${this.BASE_URL}?page=${page}&search=${search}`;
      }

      const response = await fetch(query);
      const data = (await response.json()) as Results_Gutendex;
      const books = data.results;
      const totalItems = data.results.length;

      if (!response.ok) {
        console.error("Failed to fetch books");
        throw new Error(`Response was not ok ${response.status} - ${response.statusText}`);
      }

      return {
        books,
        pagination: {
          currentPage: page,
          totalItems,
          next_page: data.next,
          prev_page: data.previous
        }
      };
    } catch (error) {
      console.log(`Error: ${error}`);
      throw error;
    }
  }

  async getBookById(id: string): Promise<Book | null> {
    try {
      const response = await fetch(`${this.BASE_URL}?ids=${id}`);
      const data = (await response.json()) as Results_Gutendex;

      if (!response.ok) {
        console.error(`Failed to fetch book id: ${id}`);
        throw `Response was not ok ${response.status} - ${response.statusText}`
      }

      return data.results[0];
    } catch (error) {
      console.log(`Error: ${error}`);
      throw error;
    }
  }

}
