import { prisma } from '../../config/prisma';
import { Prisma } from '@prisma/client';

const notDeleted = { deleted_at: null };

export async function getAllFoodService() {
  return prisma.food.findMany({ where: { ...notDeleted, is_available: true } });
}

export async function getFoodByIdService(food_id: number) {
  return prisma.food.findFirst({ where: { food_id, ...notDeleted } });
}

export async function createFoodService(data: any) {
  return prisma.food.create({
    data: {
      food_name: data.food_name,
      description: data.description,
      category: data.category,
      price: new Prisma.Decimal(data.price),
      is_available: data.is_available ?? true,
    },
  });
}

export async function updateFoodService(food_id: number, data: any) {
  const payload: any = { ...data };
  if (payload.price !== undefined) payload.price = new Prisma.Decimal(payload.price);
  return prisma.food.update({ where: { food_id }, data: payload });
}

export async function deleteFoodService(food_id: number) {
  return prisma.food.update({ where: { food_id }, data: { deleted_at: new Date() } });
}
