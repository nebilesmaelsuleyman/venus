import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Product, ProductStatus, Variant } from '@prisma/client';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async findAll(status?: ProductStatus): Promise<ProductWithRelations[]> {
    if (status) {
      return this.prisma.product.findMany({
        where: { status },
        include: {
          variants: true,
          categories: { include: { category: true } },
          segments: { include: { segment: true } },
          ingredients: true,
          skinTypes: true,
          manager: true,
        },
      });
    }
    return this.prisma.product.findMany({
      include: {
        variants: true,
        categories: { include: { category: true } },
        segments: { include: { segment: true } },
        ingredients: true,
        skinTypes: true,
        manager: true,
      },
    });
  }

  async findOne(slug: string): Promise<ProductWithRelations | null> {
    return this.prisma.product.findUnique({
      where: { slug },
      include: {
        variants: true,
        categories: { include: { category: true } },
        segments: { include: { segment: true } },
        ingredients: true,
        skinTypes: true,
        manager: true,
      },
    });
  }

  async findBySegment(segmentSlug: string, status?: ProductStatus): Promise<ProductWithRelations[]> {
    return this.prisma.product.findMany({
      where: {
        status: status || 'PUBLISHED',
        segments: { some: { segment: { slug: segmentSlug } } },
      },
      include: {
        variants: true,
        categories: { include: { category: true } },
        segments: { include: { segment: true } },
        ingredients: true,
        skinTypes: true,
        manager: true,
      },
    });
  }

  async create(data: ProductCreateData): Promise<ProductWithRelations> {
    const slug = data.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    return this.prisma.product.create({
      data: {
        ...data,
        slug,
        status: data.status || 'DRAFT',
        categories: {
          create: (data.categoryIds || []).map((catId) => ({
            category: { connect: { id: catId } },
          })),
        },
        segments: {
          create: (data.segmentIds || []).map((segId) => ({
            segment: { connect: { id: segId } },
          })),
        },
        ingredients: {
          create: (data.ingredients || []).map((ingredient) => ({ ingredient })),
        },
        skinTypes: {
          create: (data.skinTypes || []).map((skinType) => ({ skinType })),
        },
        variants: {
          create: (data.variants || []).map((v) => ({ ...v, productName: data.name })),
        },
      },
      include: {
        variants: true,
        categories: { include: { category: true } },
        segments: { include: { segment: true } },
        ingredients: true,
        skinTypes: true,
        manager: true,
      },
    });
  }

  async update(id: string, data: Partial<Product>): Promise<Product> {
    return this.prisma.product.update({ where: { id }, data });
  }

  async remove(id: string): Promise<Product> {
    return this.prisma.product.delete({ where: { id } });
  }
}

export interface ProductWithRelations extends Product {
  variants: Variant[];
  categories: { category: any }[];
  segments: { segment: any }[];
  ingredients: { ingredient: string }[];
  skinTypes: { skinType: string }[];
  manager: any;
}

export interface ProductVariantData {
  scent?: string;
  packaging?: string;
  size: string;
  stockStatus?: 'PENDING' | 'STOCKED' | 'BACKORDER' | 'OUT_OF_STOCK';
  moq?: number;
  retailPrice: number;
  b2bPrice: number;
  barcode?: string;
}

export interface ProductCreateData {
  name: string;
  description?: string;
  status?: ProductStatus;
  order?: number;
  categoryIds?: string[];
  segmentIds?: string[];
  ingredients?: string[];
  skinTypes?: string[];
  variants?: ProductVariantData[];
  managerId?: string;
}