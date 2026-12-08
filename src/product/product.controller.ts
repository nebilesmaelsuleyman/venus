import { Controller, Get, Post, Put, Delete, Param, Body, Query, NotFoundException } from '@nestjs/common';
import { ProductService, ProductWithRelations } from './product.service.js';
import { ProductStatus } from '@prisma/client';

@Controller('products')
export class ProductController {
  constructor(private productService: ProductService) {}

  @Get()
  async findAll(@Query('status') status?: string): Promise<ProductWithRelations[]> {
    if (status && Object.values(ProductStatus).includes(status as ProductStatus)) {
      return this.productService.findAll(status as ProductStatus);
    }
    return this.productService.findAll();
  }

  @Get('segment/:segment')
  async findBySegment(@Param('segment') segment: string, @Query('status') status?: string): Promise<ProductWithRelations[]> {
    return this.productService.findBySegment(segment, status ? status as ProductStatus : undefined);
  }

  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string): Promise<ProductWithRelations | null> {
    const product = await this.productService.findOne(slug);
    if (!product) {
      throw new NotFoundException(`Product with slug ${slug} not found`);
    }
    return product;
  }

  @Post()
  create(@Body() data: any) {
    return this.productService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.productService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.remove(id);
  }
}