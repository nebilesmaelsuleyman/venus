import { Category } from '@prisma/client';

export type { Category };

export type CategoryWithChildren = Category & {
  parent?: Category | null;
  children?: Category[];
  productCount?: number;
};

export interface CategoryWithDetails extends Category {
  parent: Category | null;
  children: Category[];
  productCount: number;
  products: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    status: any;
    createdAt: Date;
    updatedAt: Date;
  }[];
}

