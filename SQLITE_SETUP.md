# Book Explorer Backend - SQLite Setup Guide

## Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Initialize Database
```bash
npm run prisma:generate
npm run prisma:migrate
```

This creates `dev.db` in the project root.

### 3. Environment Variables
Create a `.env` file:
```
BOOK_URL_BASE=https://gutendex.com/books
PORT=3000
DATABASE_URL="file:./dev.db"
```

### 4. Run Development Server
```bash
npm run dev
```

## API Endpoints

### Books (Existing)
- `GET /api/books` - List books with pagination
- `GET /api/books/:id` - Get book details

### Favorites (New)
All favorite endpoints require `userId` in cookies.

**Add Favorite**
```
POST /api/favorites
Content-Type: application/json
Cookie: userId=user123

{
  "bookId": 1,
  "title": "Book Title",
  "author": "Author Name"
}
```

**Get User Favorites**
```
GET /api/favorites
Cookie: userId=user123
```

**Remove Favorite**
```
DELETE /api/favorites/:bookId
Cookie: userId=user123
```

**Check if Book is Favorited**
```
GET /api/favorites/:bookId/check
Cookie: userId=user123
```

## Frontend Integration

### Setting User Cookie
```javascript
// After user login/instantiation
document.cookie = "userId=user123; path=/; max-age=31536000"; // 1 year
```

### Add to Favorites
```javascript
fetch('http://localhost:3000/api/favorites', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({
    bookId: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald'
  })
})
```

### Get Favorites
```javascript
fetch('http://localhost:3000/api/favorites', {
  credentials: 'include'
}).then(r => r.json())
```

### Remove from Favorites
```javascript
fetch('http://localhost:3000/api/favorites/1', {
  method: 'DELETE',
  credentials: 'include'
})
```

## Render Deployment

### 1. Connect Repository
- Push code to GitHub
- Connect repo to Render

### 2. Create Web Service
- Select "Web Service"
- Choose Node environment
- Build command: `npm install && npm run prisma:generate && npm run build`
- Start command: `npm start`

### 3. Add Persistent Disk
- Name: `sqlite-data`
- Mount path: `/var/data`
- Size: 1 GB

### 4. Environment Variables
Set in Render dashboard:
- `BOOK_URL_BASE`: `https://gutendex.com/books`
- `DATABASE_URL`: `file:/var/data/dev.db`
- `NODE_ENV`: `production`

### 5. Deploy
Push to main branch - Render auto-deploys.

## Database Schema

### User Table
- `id` (String, Primary Key)
- `email` (String, Unique)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Favorite Table
- `id` (String, Primary Key)
- `userId` (String, Foreign Key)
- `bookId` (Int)
- `title` (String)
- `author` (String)
- `addedAt` (DateTime)
- Unique constraint: `userId + bookId`

## Useful Commands

```bash
npm run prisma:generate    # Generate Prisma client
npm run prisma:migrate     # Create/apply migrations
npm run prisma:studio      # Open Prisma Studio (GUI)
npm run build              # Build TypeScript
npm run dev                # Development with hot reload
npm start                  # Production start
```

## Troubleshooting

**Database locked error**: Stop all running instances and delete `dev.db`, then run migrations again.

**Prisma client not found**: Run `npm run prisma:generate`

**Cookies not working**: Ensure frontend sends `credentials: 'include'` in fetch requests.
