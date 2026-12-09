import { MarketSegment } from '@prisma/client';

export type { MarketSegment };

export interface MarketSegmentWithProducts extends MarketSegment {
  products: {
    product: {
      id: string;
      name: string;
      slug: string;
      description: string | null;
      status: string;
      variants: any[];
      categories: { category: any }[];
      ingredients: { ingredient: string }[];
      skinTypes: { skinType: string }[];
    };
  }[];
}