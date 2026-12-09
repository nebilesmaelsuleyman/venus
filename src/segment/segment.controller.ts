import { Controller, Get, Post, Put, Delete, Param, Body, NotFoundException } from '@nestjs/common';
import { SegmentService } from './segment.service.js';
import { MarketSegmentType } from '@prisma/client';

@Controller('segments')
export class SegmentController {
  constructor(private segmentService: SegmentService) {}

  @Get()
  async findAll() {
    return this.segmentService.findAll();
  }

  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string) {
    return this.segmentService.findBySlug(slug);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const segment = await this.segmentService.findOne(id);
    if (!segment) {
      throw new NotFoundException(`Segment with id ${id} not found`);
    }
    return segment;
  }

  @Post()
  create(@Body() data: { name: string; slug: string; type: MarketSegmentType }) {
    return this.segmentService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: { name?: string; slug?: string; type?: MarketSegmentType }) {
    return this.segmentService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.segmentService.remove(id);
  }
}