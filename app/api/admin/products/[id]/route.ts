import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/prisma/prisma-client';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Доступ запрещен' },
        { status: 403 }
      );
    }

    const { id } = await params;
    const productId = parseInt(id);
    const { name, imageUrl, categoryId, items, ingredientIds } = await request.json();

    // Удаляем старые варианты продукта
    await prisma.productItem.deleteMany({
      where: { productId },
    });

    const product = await prisma.product.update({
      where: { id: productId },
      data: {
        name,
        imageUrl,
        categoryId,
        items: {
          create: items,
        },
        ingredients: {
          set: ingredientIds.map((id: number) => ({ id })),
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
    console.error('Ошибка обновления продукта:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Доступ запрещен' },
        { status: 403 }
      );
    }

    const { id } = await params;
    const productId = parseInt(id);

    // Сначала удаляем связанные ProductItem
    await prisma.productItem.deleteMany({
      where: { productId },
    });

    // Затем удаляем сам продукт
    await prisma.product.delete({
      where: { id: productId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Ошибка удаления продукта:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}
