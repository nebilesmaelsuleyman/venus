import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Category, CategoryWithChildren, CategoryWithDetails } from './category.types.js';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<CategoryWithChildren[]> {
    const categories = await this.prisma.category.findMany({
      orderBy: { name: 'asc' },
    });

    // Fetch children and parent relationships
    const result = await Promise.all(categories.map(async cat => {
      const children = await this.prisma.category.findMany({
        where: { parentId: cat.id },
      });
      const parent = cat.parentId ? await this.prisma.category.findUnique({ where: { id: cat.parentId } }) : null;

      const productCount = await this.prisma.productCategory.count({
        where: { categoryId: cat.id },
      });

      return {
        ...cat,
        parent,
        children,
        productCount,
      };
    }));

    return result;
  }

  async findOne(id: string): Promise<CategoryWithDetails | null> {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });
    if (!category) return null;

    const parent = category.parentId ? await this.prisma.category.findUnique({ where: { id: category.parentId } }) : null;
    const children = await this.prisma.category.findMany({ where: { parentId: id } });
    const products = await this.prisma.productCategory.findMany({
      where: { categoryId: id },
      include: { product: true },
    });

    return {
      id: category.id,
      name: category.name,
      slug: category.slug,
      parentId: category.parentId,
      parent,
      children,
      productCount: products.length,
      products: products.map(p => ({
        id: p.product.id,
        name: p.product.name,
        slug: p.product.slug,
        description: p.product.description,
        status: p.product.status,
        createdAt: p.product.createdAt,
        updatedAt: p.product.updatedAt,
      })),
    };
  }

  async findBySlug(slug: string): Promise<Category | null> {
    return this.prisma.category.findUnique({ where: { slug } });
  }

  async create(data: { name: string; slug: string; parentId?: string }): Promise<Category> {
    return this.prisma.category.create({ data });
  }

  async update(id: string, data: Partial<Category>): Promise<Category> {
    return this.prisma.category.update({ where: { id }, data });
  }

  async remove(id: string): Promise<Category> {
    return this.prisma.category.delete({ where: { id } });
  }
}
