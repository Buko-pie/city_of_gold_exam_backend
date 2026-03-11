import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class FavoriteService {
  async addFavorite(userId: string, bookId: number, title: string, author: string) {
    return prisma.favorite.upsert({
      where: {
        userId_bookId: { userId, bookId }
      },
      update: {},
      create: {
        userId,
        bookId,
        title,
        author
      }
    });
  }

  async removeFavorite(userId: string, bookId: number) {
    return prisma.favorite.delete({
      where: {
        userId_bookId: { userId, bookId }
      }
    });
  }

  async getUserFavorites(userId: string) {
    return prisma.favorite.findMany({
      where: { userId },
      orderBy: { addedAt: 'desc' }
    });
  }

  async isFavorite(userId: string, bookId: number) {
    const favorite = await prisma.favorite.findUnique({
      where: {
        userId_bookId: { userId, bookId }
      }
    });
    return !!favorite;
  }

  async getOrCreateUser(email: string) {
    return prisma.user.upsert({
      where: { email },
      update: {},
      create: { email }
    });
  }
}

export const favoriteService = new FavoriteService();
