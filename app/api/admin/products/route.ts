import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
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

    const products = await prisma.product.findMany({
      include: {
        category: true,
        items: true,
        ingredients: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error('Ошибка получения продуктов:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Доступ запрещен' },
        { status: 403 }
      );
    }

    const { name, imageUrl, categoryId, items, ingredientIds } = await request.json();

    // Валидация данных
    if (!name || !imageUrl || !categoryId) {
      return NextResponse.json(
        { error: 'Название, изображение и категория обязательны' },
        { status: 400 }
      );
    }

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Добавьте хотя бы один вариант продукта' },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        imageUrl,
        categoryId,
        items: {
          create: items,
        },
        ingredients: {
          connect: ingredientIds?.map((id: number) => ({ id })) || [],
        },
      },
      include: {
        category: true,
        items: true,
        ingredients: true,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error('Ошибка создания продукта:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}
