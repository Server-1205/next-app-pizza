import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/prisma/prisma-client';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Доступ запрещен' },
        { status: 403 }
      );
    }

    // Получаем статистику
    const [
      totalOrders,
      totalUsers,
      totalProducts,
      totalRevenue,
      totalIngredients,
      totalCategories,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.user.count(),
      prisma.product.count(),
      prisma.order.aggregate({
        _sum: {
          totalAmount: true,
        },
      }),
      prisma.ingredient.count(),
      prisma.category.count(),
    ]);

    return NextResponse.json({
      totalOrders,
      totalUsers,
      totalProducts,
      totalRevenue: totalRevenue._sum.totalAmount || 0,
      totalIngredients,
      totalCategories,
    });
  } catch (error) {
    console.error('Ошибка получения статистики:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}
