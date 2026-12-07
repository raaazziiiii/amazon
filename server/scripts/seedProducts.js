import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';
import productModel from '../models/productModel.js';

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });

// TODO: Replace this placeholder with a real Cloudinary image URL before displaying seeded products.
const placeholderImage = 'https://res.cloudinary.com/your-cloud-name/image/upload/REPLACE_WITH_PRODUCT_IMAGE.jpg';

const products = [
  {
    name: 'Flannel Check Shirt',
    description: 'Soft brushed cotton flannel with a classic check pattern for cool-weather layering.',
    price: 1499,
    category: 'Men',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: true,
  },
  {
    name: 'Thermal Henley',
    description: 'A warm rib-knit henley with a button placket and a comfortable everyday fit.',
    price: 999,
    category: 'Men',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Wool-Blend Overshirt',
    description: 'A structured wool-blend overshirt that adds a warm layer over tees and knits.',
    price: 2299,
    category: 'Men',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Corduroy Button-Up',
    description: 'Textured cotton corduroy with a relaxed shape for easy winter layering.',
    price: 1799,
    category: 'Men',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Fleece-Lined Trousers',
    description: 'Straight-fit trousers with a soft fleece lining for added warmth on cold days.',
    price: 1999,
    category: 'Men',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: true,
  },
  {
    name: 'Winter Cargo Pants',
    description: 'Durable cotton cargo pants with a warm brushed interior and practical pockets.',
    price: 1899,
    category: 'Men',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Thick Denim Jeans',
    description: 'Everyday straight-leg denim made from substantial cotton for cool-weather wear.',
    price: 2199,
    category: 'Men',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Fleece Joggers',
    description: 'Soft cotton-blend joggers with a brushed fleece interior and tapered cuffs.',
    price: 1299,
    category: 'Men',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Brushed Flannel Shirt',
    description: 'A relaxed brushed flannel shirt with a soft hand feel and timeless checks.',
    price: 1399,
    category: 'Women',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: true,
  },
  {
    name: 'Ribbed Thermal Top',
    description: 'A close-fitting ribbed thermal top that layers comfortably under winter outfits.',
    price: 799,
    category: 'Women',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Wool-Blend Blouse',
    description: 'A lightweight wool-blend blouse with a neat collar and a softly draped fit.',
    price: 1999,
    category: 'Women',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Knit Button-Up',
    description: 'A cozy knitted button-up with a clean finish for workdays and weekends.',
    price: 1699,
    category: 'Women',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Fleece-Lined Leggings',
    description: 'Stretch leggings with a soft warm lining for comfortable cold-weather outfits.',
    price: 999,
    category: 'Women',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: true,
  },
  {
    name: 'Wool Straight Trousers',
    description: 'Tailored straight-leg trousers in a smooth wool blend for a warm polished look.',
    price: 2299,
    category: 'Women',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Thermal Jeans',
    description: 'Classic five-pocket jeans with a soft brushed backing for extra winter comfort.',
    price: 2199,
    category: 'Women',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Corduroy Pants',
    description: 'Soft cotton corduroy trousers with a straight fit and an easy-to-style texture.',
    price: 1799,
    category: 'Women',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestSeller: false,
  },
  {
    name: 'Kids Flannel Shirt',
    description: 'A soft cotton flannel shirt with a cheerful check pattern for chilly outings.',
    price: 899,
    category: 'Kids',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L'],
    bestSeller: true,
  },
  {
    name: 'Kids Thermal Top',
    description: 'A lightweight ribbed thermal top that keeps kids comfortable under layers.',
    price: 599,
    category: 'Kids',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L'],
    bestSeller: false,
  },
  {
    name: 'Kids Fleece Shirt',
    description: 'A warm fleece-backed shirt with a relaxed fit for playtime in cool weather.',
    price: 999,
    category: 'Kids',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L'],
    bestSeller: false,
  },
  {
    name: 'Kids Knit Pullover',
    description: 'A soft everyday knit pullover with ribbed cuffs and a cozy crew neckline.',
    price: 1199,
    category: 'Kids',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L'],
    bestSeller: false,
  },
  {
    name: 'Kids Fleece Joggers',
    description: 'Comfortable joggers with a brushed fleece interior and an easy elastic waist.',
    price: 799,
    category: 'Kids',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L'],
    bestSeller: true,
  },
  {
    name: 'Kids Thermal Leggings',
    description: 'Soft stretch leggings with a warm inner finish for layering on cold days.',
    price: 699,
    category: 'Kids',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L'],
    bestSeller: false,
  },
  {
    name: 'Kids Winter Jeans',
    description: 'Hard-wearing denim jeans with a comfortable fit for everyday winter adventures.',
    price: 1299,
    category: 'Kids',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L'],
    bestSeller: false,
  },
  {
    name: 'Kids Corduroy Pants',
    description: 'Soft corduroy pants with a flexible waist and room to move and play.',
    price: 1099,
    category: 'Kids',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L'],
    bestSeller: false,
  },
].map((product) => ({
  ...product,
  price: product.name.toLowerCase().includes('jacket')
    ? 1599
    : Math.min(Math.max(product.price, 499), 1499),
  image: [placeholderImage],
  date: Date.now(),
}));

const seedProducts = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('MONGO_URI is not configured in server/.env');
  }

  await mongoose.connect(mongoUri);
  const updatedProducts = await productModel.bulkWrite(products.map((product) => ({
    updateMany: {
      filter: { name: product.name },
      update: { $set: { price: product.price } },
    },
  })));
  const existingProducts = await productModel
    .find({ name: { $in: products.map(({ name }) => name) } })
    .select('name')
    .lean();
  const existingNames = new Set(existingProducts.map(({ name }) => name));
  const newProducts = products.filter(({ name }) => !existingNames.has(name));

  if (newProducts.length === 0) {
    console.log(`Updated ${updatedProducts.modifiedCount} existing winter products; no new products needed.`);
    return;
  }

  const insertedProducts = await productModel.insertMany(newProducts);
  console.log(`Updated ${updatedProducts.modifiedCount} existing winter products and inserted ${insertedProducts.length} new products.`);
};

try {
  await seedProducts();
} catch (error) {
  console.error('Product seeding failed:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
