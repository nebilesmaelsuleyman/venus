import { PrismaClient, MarketSegmentType } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';
import 'dotenv/config';

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  }),
});

async function main() {
  console.log('🌱 Starting database seed...');

  // 36 Market Segments
  const marketSegments = [
    { name: 'Residential', slug: 'residential', type: MarketSegmentType.Residential },
    { name: 'Hospitality', slug: 'hospitality', type: MarketSegmentType.Hospitality },
    { name: 'Medical', slug: 'medical', type: MarketSegmentType.Medical },
    { name: 'Pharmacy', slug: 'pharmacy', type: MarketSegmentType.Pharmacy },
    { name: 'Cosmetics', slug: 'cosmetics', type: MarketSegmentType.Cosmetics },
    { name: 'Dermo', slug: 'dermo', type: MarketSegmentType.Dermo },
    { name: 'Retail', slug: 'retail', type: MarketSegmentType.Retail },
    { name: 'Home Decor', slug: 'home-decor', type: MarketSegmentType.HomeDecor },
    { name: 'Wellness', slug: 'wellness', type: MarketSegmentType.Wellness },
    { name: 'Ayurvedic', slug: 'ayurvedic', type: MarketSegmentType.Ayurvedic },
    { name: 'Spa & Salon', slug: 'spa-salon', type: MarketSegmentType.Wellness },
    { name: 'Corporate Gifting', slug: 'corporate-gifting', type: MarketSegmentType.Retail },
    { name: 'Eco Stores', slug: 'eco-stores', type: MarketSegmentType.Retail },
    { name: 'Baby & Child', slug: 'baby-child', type: MarketSegmentType.Residential },
    { name: 'Pet Care', slug: 'pet-care', type: MarketSegmentType.Residential },
    { name: 'Luxury Hotels', slug: 'luxury-hotels', type: MarketSegmentType.Hospitality },
    { name: 'Boutique Hotels', slug: 'boutique-hotels', type: MarketSegmentType.Hospitality },
    { name: 'Resorts', slug: 'resorts', type: MarketSegmentType.Hospitality },
    { name: 'Dermatology Clinics', slug: 'dermatology-clinics', type: MarketSegmentType.Medical },
    { name: 'Aesthetic Clinics', slug: 'aesthetic-clinics', type: MarketSegmentType.Medical },
    { name: 'Hospitals', slug: 'hospitals', type: MarketSegmentType.Medical },
    { name: 'Pharmacies', slug: 'pharmacies', type: MarketSegmentType.Pharmacy },
    { name: 'Drugstores', slug: 'drugstores', type: MarketSegmentType.Pharmacy },
    { name: 'Beauty Retailers', slug: 'beauty-retailers', type: MarketSegmentType.Cosmetics },
    { name: 'Department Stores', slug: 'department-stores', type: MarketSegmentType.Cosmetics },
    { name: 'Online Marketplaces', slug: 'online-marketplaces', type: MarketSegmentType.Cosmetics },
    { name: 'Organic Shops', slug: 'organic-shops', type: MarketSegmentType.Retail },
    { name: 'Concept Stores', slug: 'concept-stores', type: MarketSegmentType.Retail },
    { name: 'Gift Shops', slug: 'gift-shops', type: MarketSegmentType.Retail },
    { name: 'Interior Designers', slug: 'interior-designers', type: MarketSegmentType.HomeDecor },
    { name: 'Architects', slug: 'architects', type: MarketSegmentType.HomeDecor },
    { name: 'Yoga Studios', slug: 'yoga-studios', type: MarketSegmentType.Wellness },
    { name: 'Meditation Centers', slug: 'meditation-centers', type: MarketSegmentType.Wellness },
    { name: 'Wellness Retreats', slug: 'wellness-retreats', type: MarketSegmentType.Wellness },
    { name: 'Ayurvedic Practitioners', slug: 'ayurvedic-practitioners', type: MarketSegmentType.Ayurvedic },
    { name: 'Holistic Health', slug: 'holistic-health', type: MarketSegmentType.Ayurvedic },
    { name: 'Natural Therapies', slug: 'natural-therapies', type: MarketSegmentType.Ayurvedic },
  ];

  for (const segment of marketSegments) {
    await prisma.marketSegment.upsert({
      where: { slug: segment.slug },
      update: {},
      create: segment,
    });
  }
  console.log('✅ Market segments created');

  // Category Hierarchy
  const categories = [
    // Level 1
    { name: 'Soaps', slug: 'soaps', parentId: null },
    { name: 'Body Care', slug: 'body-care', parentId: null },
    { name: 'Face Care', slug: 'face-care', parentId: null },
    { name: 'Hair Care', slug: 'hair-care', parentId: null },
    { name: 'Gift Sets', slug: 'gift-sets', parentId: null },

    // Level 2 - Soaps
    { name: 'Bar Soaps', slug: 'bar-soaps', parentId: 'soaps' },
    { name: 'Liquid Soaps', slug: 'liquid-soaps', parentId: 'soaps' },
    { name: 'Specialty Soaps', slug: 'specialty-soaps', parentId: 'soaps' },

    // Level 2 - Body Care
    { name: 'Body Lotions', slug: 'body-lotions', parentId: 'body-care' },
    { name: 'Body Oils', slug: 'body-oils', parentId: 'body-care' },
    { name: 'Body Scrubs', slug: 'body-scrubs', parentId: 'body-care' },
    { name: 'Body Butters', slug: 'body-butters', parentId: 'body-care' },

    // Level 2 - Face Care
    { name: 'Cleansers', slug: 'cleansers', parentId: 'face-care' },
    { name: 'Moisturizers', slug: 'moisturizers', parentId: 'face-care' },
    { name: 'Serums', slug: 'serums', parentId: 'face-care' },
    { name: 'Masks', slug: 'masks', parentId: 'face-care' },

    // Level 2 - Hair Care
    { name: 'Shampoos', slug: 'shampoos', parentId: 'hair-care' },
    { name: 'Conditioners', slug: 'conditioners', parentId: 'hair-care' },
    { name: 'Hair Oils', slug: 'hair-oils', parentId: 'hair-care' },
    { name: 'Hair Masks', slug: 'hair-masks', parentId: 'hair-care' },

    // Level 3 - Bar Soaps
    { name: 'Cold Process', slug: 'cold-process', parentId: 'bar-soaps' },
    { name: 'Hot Process', slug: 'hot-process', parentId: 'bar-soaps' },
    { name: 'Melt & Pour', slug: 'melt-pour', parentId: 'bar-soaps' },
    { name: 'Glycerin Soaps', slug: 'glycerin-soaps', parentId: 'bar-soaps' },

    // Level 3 - Liquid Soaps
    { name: 'Hand Wash', slug: 'hand-wash', parentId: 'liquid-soaps' },
    { name: 'Body Wash', slug: 'body-wash', parentId: 'liquid-soaps' },
    { name: 'Foaming Soaps', slug: 'foaming-soaps', parentId: 'liquid-soaps' },
  ];

  for (const category of categories) {
    const parent = category.parentId ? await prisma.category.findUnique({ where: { slug: category.parentId } }) : null;
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: {
        name: category.name,
        slug: category.slug,
        parentId: parent?.id,
      },
    });
  }
  console.log('✅ Categories created');

  // Get categories for product assignment
  const barSoapsCat = await prisma.category.findUnique({ where: { slug: 'bar-soaps' } });
  const coldProcessCat = await prisma.category.findUnique({ where: { slug: 'cold-process' } });
  const bodyLotionsCat = await prisma.category.findUnique({ where: { slug: 'body-lotions' } });
  const cleansersCat = await prisma.category.findUnique({ where: { slug: 'cleansers' } });
  const shampoosCat = await prisma.category.findUnique({ where: { slug: 'shampoos' } });
  const giftSetsCat = await prisma.category.findUnique({ where: { slug: 'gift-sets' } });

  // Get market segments for product assignment
  const residential = await prisma.marketSegment.findUnique({ where: { slug: 'residential' } });
  const hospitality = await prisma.marketSegment.findUnique({ where: { slug: 'hospitality' } });
  const cosmetics = await prisma.marketSegment.findUnique({ where: { slug: 'cosmetics' } });
  const wellness = await prisma.marketSegment.findUnique({ where: { slug: 'wellness' } });
  const pharmacy = await prisma.marketSegment.findUnique({ where: { slug: 'pharmacy' } });
  const dermo = await prisma.marketSegment.findUnique({ where: { slug: 'dermo' } });
  const retail = await prisma.marketSegment.findUnique({ where: { slug: 'retail' } });
  const corporateGifting = await prisma.marketSegment.findUnique({ where: { slug: 'corporate-gifting' } });

  // 5 Sample Products with Variants
  const products = [
    {
      name: 'Lavender Dream Bar Soap',
      slug: 'lavender-dream-bar-soap',
      description: 'Handcrafted cold-process soap infused with organic lavender essential oil and dried lavender buds. Gentle on sensitive skin, leaves a calming aroma.',
      status: 'PUBLISHED' as const,
      order: 1,
      categories: [barSoapsCat!.id, coldProcessCat!.id],
      segments: [residential!.id, hospitality!.id, wellness!.id],
      ingredients: ['Olive Oil', 'Coconut Oil', 'Shea Butter', 'Lavender Essential Oil', 'Dried Lavender'],
      skinTypes: ['Sensitive', 'Normal', 'Dry'],
      variants: [
        { scent: 'Lavender', packaging: 'PMSB', size: '125ml', stockStatus: 'STOCKED' as const, moq: 100, retailPrice: 18.00, b2bPrice: 12.50, barcode: '8901234567890' },
        { scent: 'Lavender', packaging: 'PMSR', size: '250ml', stockStatus: 'STOCKED' as const, moq: 50, retailPrice: 32.00, b2bPrice: 22.00, barcode: '8901234567891' },
        { scent: 'Lavender', packaging: 'VMSB', size: '500ml', stockStatus: 'BACKORDER' as const, moq: 30, retailPrice: 58.00, b2bPrice: 40.00, barcode: '8901234567892' },
        { scent: 'Lavender', packaging: 'VMSR', size: '1000ml', stockStatus: 'STOCKED' as const, moq: 20, retailPrice: 105.00, b2bPrice: 72.00, barcode: '8901234567893' },
      ],
    },
    {
      name: 'Citrus Burst Body Lotion',
      slug: 'citrus-burst-body-lotion',
      description: 'Lightweight, fast-absorbing body lotion with vitamin C-rich citrus extracts. Hydrates and brightens skin with a refreshing orange-grapefruit scent.',
      status: 'PUBLISHED' as const,
      order: 2,
      categories: [bodyLotionsCat!.id],
      segments: [residential!.id, cosmetics!.id, pharmacy!.id],
      ingredients: ['Aloe Vera', 'Shea Butter', 'Orange Extract', 'Grapefruit Extract', 'Vitamin E', 'Hyaluronic Acid'],
      skinTypes: ['Normal', 'Oily', 'Combination'],
      variants: [
        { scent: 'Citrus Burst', packaging: 'PMSR', size: '250ml', stockStatus: 'STOCKED' as const, moq: 100, retailPrice: 28.00, b2bPrice: 19.50, barcode: '8901234567894' },
        { scent: 'Citrus Burst', packaging: 'VMSB', size: '500ml', stockStatus: 'STOCKED' as const, moq: 50, retailPrice: 48.00, b2bPrice: 33.50, barcode: '8901234567895' },
        { scent: 'Citrus Burst', packaging: 'VMSR', size: '1000ml', stockStatus: 'STOCKED' as const, moq: 30, retailPrice: 85.00, b2bPrice: 59.00, barcode: '8901234567896' },
      ],
    },
    {
      name: 'Rose Gold Face Cleanser',
      slug: 'rose-gold-face-cleanser',
      description: 'Gentle cream cleanser with rosehip oil and 24k gold particles. Removes impurities while maintaining skin barrier. Leaves skin radiant and soft.',
      status: 'PUBLISHED' as const,
      order: 3,
      categories: [cleansersCat!.id],
      segments: [cosmetics!.id, dermo!.id, pharmacy!.id],
      ingredients: ['Rosehip Oil', '24k Gold Particles', 'Ceramides', 'Glycerin', 'Chamomile Extract'],
      skinTypes: ['Sensitive', 'Dry', 'Mature'],
      variants: [
        { scent: 'Rose', packaging: 'PMSB', size: '125ml', stockStatus: 'STOCKED' as const, moq: 100, retailPrice: 42.00, b2bPrice: 29.00, barcode: '8901234567897' },
        { scent: 'Rose', packaging: 'PMSR', size: '250ml', stockStatus: 'STOCKED' as const, moq: 50, retailPrice: 75.00, b2bPrice: 52.00, barcode: '8901234567898' },
      ],
    },
    {
      name: 'Argan Silk Shampoo',
      slug: 'argan-silk-shampoo',
      description: 'Sulfate-free shampoo enriched with Moroccan argan oil and silk proteins. Restores shine, reduces frizz, and strengthens hair from root to tip.',
      status: 'PUBLISHED' as const,
      order: 4,
      categories: [shampoosCat!.id],
      segments: [cosmetics!.id, hospitality!.id, retail!.id],
      ingredients: ['Argan Oil', 'Silk Proteins', 'Panthenol', 'Aloe Vera', 'Coconut Derivatives'],
      skinTypes: ['All Hair Types', 'Damaged', 'Color-Treated'],
      variants: [
        { scent: 'Unscented', packaging: 'PMSR', size: '250ml', stockStatus: 'STOCKED' as const, moq: 100, retailPrice: 35.00, b2bPrice: 24.50, barcode: '8901234567899' },
        { scent: 'Unscented', packaging: 'VMSB', size: '500ml', stockStatus: 'STOCKED' as const, moq: 50, retailPrice: 62.00, b2bPrice: 43.00, barcode: '8901234567900' },
        { scent: 'Unscented', packaging: 'VMSR', size: '1000ml', stockStatus: 'BACKORDER' as const, moq: 30, retailPrice: 110.00, b2bPrice: 76.00, barcode: '8901234567901' },
      ],
    },
    {
      name: 'Artisan Soap Collection Gift Set',
      slug: 'artisan-soap-collection-gift-set',
      description: 'Curated collection of 4 signature bar soaps in a premium magnetic closure box. Perfect for gifting or sampling our bestsellers.',
      status: 'PUBLISHED' as const,
      order: 5,
      categories: [giftSetsCat!.id, barSoapsCat!.id],
      segments: [residential!.id, hospitality!.id, corporateGifting!.id, retail!.id],
      ingredients: ['Various - See individual soaps'],
      skinTypes: ['All Skin Types'],
      variants: [
        { scent: 'Mixed (Lavender, Citrus, Rose, Sandalwood)', packaging: 'PMSB', size: '4 x 125ml', stockStatus: 'STOCKED' as const, moq: 50, retailPrice: 68.00, b2bPrice: 47.00, barcode: '8901234567902' },
        { scent: 'Mixed (Lavender, Citrus, Rose, Sandalwood)', packaging: 'PMSR', size: '4 x 250ml', stockStatus: 'STOCKED' as const, moq: 30, retailPrice: 125.00, b2bPrice: 86.00, barcode: '8901234567903' },
      ],
    },
  ];

  for (const productData of products) {
    const { categories: catIds, segments: segIds, ingredients, skinTypes, variants, ...product } = productData;

    const createdProduct = await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });

    // Categories
    for (const catId of catIds) {
      await prisma.productCategory.upsert({
        where: { productId_categoryId: { productId: createdProduct.id, categoryId: catId } },
        update: {},
        create: { productId: createdProduct.id, categoryId: catId },
      });
    }

    // Segments
    for (const segId of segIds) {
      await prisma.productSegment.upsert({
        where: { productId_segmentId: { productId: createdProduct.id, segmentId: segId } },
        update: {},
        create: { productId: createdProduct.id, segmentId: segId },
      });
    }

    // Ingredients
    for (const ingredient of ingredients) {
      await prisma.productIngredient.upsert({
        where: { productId_ingredient: { productId: createdProduct.id, ingredient } },
        update: {},
        create: { productId: createdProduct.id, ingredient },
      });
    }

    // Skin Types
    for (const skinType of skinTypes) {
      await prisma.productSkinType.upsert({
        where: { productId_skinType: { productId: createdProduct.id, skinType } },
        update: {},
        create: { productId: createdProduct.id, skinType },
      });
    }

    // Variants
    for (const variant of variants) {
      const createdVariant = await prisma.variant.create({
        data: {
          productId: createdProduct.id,
          ...variant,
        },
      });

      // Link variants to segments via SegmentTenant
      for (const segId of segIds) {
        await prisma.segmentTenant.upsert({
          where: { variantId_segmentId: { variantId: createdVariant.id, segmentId: segId } },
          update: {},
          create: { variantId: createdVariant.id, segmentId: segId },
        });
      }
    }

    console.log(`✅ Product created: ${product.name}`);
  }

  // Create a test B2B user
  const passwordHash = await bcrypt.hash('password123', 10);

  await prisma.user.upsert({
    where: { email: 'b2b@venus.com' },
    update: {},
    create: {
      email: 'b2b@venus.com',
      passwordHash,
      role: 'B2B_USER',
      name: 'Test B2B Buyer',
      company: 'Venus Test Company',
    },
  });

  // Create admin user
  const adminHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@venus.com' },
    update: {},
    create: {
      email: 'admin@venus.com',
      passwordHash: adminHash,
      role: 'ADMIN',
      name: 'Admin User',
    },
  });

  console.log('✅ Test users created');
  console.log('🌱 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });