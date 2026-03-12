# Book Explorer Backend

A Node.js/Express API service that provides book discovery and exploration capabilities. Integrates with the Gutendex API to deliver comprehensive book data with pagination, search, and user favorites management.

## Features

- Browse paginated book collections
- Search books by title and author
- View detailed book information
- Manage user favorites with SQLite persistence
- Health check endpoint for service monitoring
- CORS-enabled for cross-origin requests
- Type-safe TypeScript implementation

## Installation & Setup

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```
   Or create `.env` manually with:
   ```
   BOOK_URL_BASE=https://gutendex.com/books
   PORT=3000
   DATABASE_URL=file:./dev.db
   ```

4. **Setup database (if using Prisma)**
   ```bash
   npx prisma migrate dev
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## API Endpoints

### Books

- **GET** `/api/books` - List books with pagination and search
  - Query Parameters:
    - `page` (optional): Page number (default: 1)
    - `search` (optional): Search query for book title/author
  - Response: Paginated list of books with metadata

- **GET** `/api/books/:id` - Get book details by ID
  - Response: Complete book information including authors, subjects, formats

### Favorites

- **POST** `/api/favorites` - Add book to favorites
  - Body: `{ userId: string, bookId: number, title: string, author: string }`
  - Response: Favorite record

- **DELETE** `/api/favorites/:bookId` - Remove book from favorites
  - Query Parameters:
    - `userId` (required): User ID
  - Response: Success confirmation

- **GET** `/api/favorites` - Get user's favorite books
  - Query Parameters:
    - `userId` (required): User ID
  - Response: Array of favorite books

- **GET** `/api/favorites/check/:bookId` - Check if book is favorited
  - Query Parameters:
    - `userId` (required): User ID
  - Response: `{ isFavorite: boolean }`

### Health

- **GET** `/health` - Service health check
  - Response: `{ status: "ok", timestamp: string }`

## Development

### Available Scripts

```bash
npm run dev          # Start development server with watch mode
npm run build        # Compile TypeScript to JavaScript
npm start            # Run compiled production build
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
```

### Project Structure

```
src/
├── index.ts              # Express app initialization
├── types/                # TypeScript interfaces
├── routes/               # API route handlers
├── services/             # Business logic layer
└── data/                 # Mock data (development)
```

## Technology Stack

- **Runtime**: Node.js (ES2020)
- **Language**: TypeScript 5.3.0
- **Framework**: Express 4.18.0
- **Database**: SQLite with Prisma ORM
- **Testing**: Vitest
- **External API**: Gutendex

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `BOOK_URL_BASE` | Gutendex API base URL | Yes | - |
| `PORT` | Server port | No | 3000 |
| `DATABASE_URL` | SQLite database path | No | file:./dev.db |

## License

MIT
