import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { MarketSegment, MarketSegmentType } from '@prisma/client';
import { MarketSegmentWithProducts } from './segment.types.js';

@Injectable()
export class SegmentService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<MarketSegment[]> {
    return this.prisma.marketSegment.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string): Promise<MarketSegmentWithProducts | null> {
    return this.prisma.marketSegment.findUnique({
      where: { id },
      include: {
        products: {
          where: { product: { status: 'PUBLISHED' } },
          include: {
            product: {
              include: {
                variants: true,
                categories: { include: { category: true } },
                ingredients: true,
                skinTypes: true,
              },
            },
          },
        },
      },
    });
  }

  async findBySlug(slug: string): Promise<MarketSegmentWithProducts | null> {
    return this.prisma.marketSegment.findUnique({
      where: { slug },
      include: {
        products: {
          where: { product: { status: 'PUBLISHED' } },
          include: {
            product: {
              include: {
                variants: true,
                categories: { include: { category: true } },
                ingredients: true,
                skinTypes: true,
              },
            },
          },
        },
      },
    });
  }

  async create(data: { name: string; slug: string; type: MarketSegmentType }): Promise<MarketSegment> {
    return this.prisma.marketSegment.create({ data });
  }

  async update(id: string, data: Partial<MarketSegment>): Promise<MarketSegment> {
    return this.prisma.marketSegment.update({ where: { id }, data });
  }

  async remove(id: string): Promise<MarketSegment> {
    return this.prisma.marketSegment.delete({ where: { id } });
  }
}