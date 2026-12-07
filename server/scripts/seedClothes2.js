import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';
import { v2 as cloudinary } from 'cloudinary';
import productModel from '../models/productModel.js';

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });

const imageDirectory = new URL('../../front-end/src/assets/clothes%202/', import.meta.url);

const products = [
  {
    name: 'Blush Tie-Waist Dress',
    description: 'A sleeveless blush dress with a button front and an adjustable waist tie.',
    price: 1199,
    category: 'Women',
    filename: '03d17b74083eab433ea19b6be067d1c5.jpg',
  },
  {
    name: 'Mauve Day Dress',
    description: 'A softly structured mauve dress with a flattering waist and an easy everyday fit.',
    price: 1399,
    category: 'Women',
    filename: '1112252-19185997.avif',
    bestSeller: true,
  },
  {
    name: 'Striped Formal Shirt',
    description: 'A crisp long-sleeve striped shirt styled for smart everyday dressing.',
    price: 999,
    category: 'Men',
    filename: '288586-2019-10-10-17_12_28.567823-big-image.jpg',
  },
  {
    name: 'Red Stripe Button-Down',
    description: 'A polished red-and-white striped shirt with a classic collar and button front.',
    price: 899,
    category: 'Men',
    filename: '582030092f098148ff592e15c1f91b5a.jpg',
  },
  {
    name: 'Teal Ethnic Kurta Set',
    description: 'A refined teal traditional outfit with a coordinating jacket and light trousers.',
    price: 1499,
    category: 'Men',
    filename: 'dsc06987_orig.jpg',
    bestSeller: true,
  },
  {
    name: 'Printed Kurta Set',
    description: 'A festive printed kurta with neutral trousers for celebrations and family occasions.',
    price: 1299,
    category: 'Men',
    filename: 'dsc07100_orig.jpg',
  },
  {
    name: 'Blue Ribbed Dress',
    description: 'A simple blue ribbed dress with a comfortable shape for sunny days.',
    price: 1099,
    category: 'Women',
    filename: 'images.jpeg',
  },
  {
    name: 'Floral Ethnic Set',
    description: 'A coordinated floral ethnic outfit with a sleeveless kurta and matching trousers.',
    price: 1399,
    category: 'Women',
    filename: 'product-jpeg-500x500.webp',
    bestSeller: true,
  },
  {
    name: 'Embroidered Red Kurta Set',
    description: 'A rich red kurta set with delicate embroidery and a graceful straight silhouette.',
    price: 1499,
    category: 'Women',
    filename: 'rDBlKtlF_66d189ce219f4b00a42eb0eb60fa306f.webp',
  },
  {
    name: 'Kids Mustard Kurta Set',
    description: 'A bright mustard kurta with light trousers, made for little ones’ festive days.',
    price: 899,
    category: 'Kids',
    filename: 'kinnarigandhi_ltwt_people-6.avif',
  },
  {
    name: 'Kids Pink Check Shirt',
    description: 'A short-sleeve pink check shirt with a comfortable fit for everyday adventures.',
    price: 599,
    category: 'Kids',
    filename: 'kinnarigandhi_ltwt_peopleresized-153.avif',
  },
  {
    name: 'Kids Party Skirt Set',
    description: 'A pretty white top and bright pink skirt set for parties and special outings.',
    price: 799,
    category: 'Kids',
    filename: 'little-girl-studio_1303-5617.avif',
  },
  {
    name: 'Teal Overshirt and Denim',
    description: 'A casual teal overshirt styled with a white tee and classic blue denim.',
    price: 1499,
    category: 'Men',
    filename: 'portrait-handsome-smiling-stylish-young-man-model-wearing-jeans-clothes-sunglasses-fashion-man_158538-5023.avif',
  },
  {
    name: 'Winter Knit Sweater',
    description: 'A cozy cream knit sweater with a relaxed fit for cool-weather layering.',
    price: 1299,
    category: 'Men',
    filename: 'premium_photo-1669688174622-0393f5c6baa2.avif',
  },
  {
    name: 'Men’s Floral Ethnic Set',
    description: 'A pastel printed waistcoat and kurta set for celebrations and family occasions.',
    price: 1499,
    category: 'Men',
    filename: 'Indian Attire for Men A Complete Guide_blog 2 copy.jpg',
  },
].map((product) => ({
  ...product,
  subCategory: product.name === 'Winter Knit Sweater' ? 'Winterwear' : 'Topwear',
  sizes: product.category === 'Kids' ? ['S', 'M', 'L'] : ['S', 'M', 'L', 'XL', 'XXL'],
  bestSeller: product.bestSeller ?? false,
}));

const existingCatalogPrices = [
  { name: 'women round neck cotton top', price: 699 },
  { name: 'men round neck pure cotton t-shirt', price: 499 },
  { name: 'Unisex', price: 799 },
  { name: 'SportsWear', price: 799 },
  { name: 'Premium Jacket', price: 1599 },
  { name: 'Premium Jackets', price: 1599 },
  { name: 'Marvel Shirt', price: 499 },
  { name: 'formal pant', price: 999 },
  { name: 'formal shirt', price: 899 },
  { name: 'baggy jeans', price: 1099 },
  { name: 'short kurti', price: 899 },
  { name: 'formal shirt for kids', price: 699 },
  { name: 'full sleeves beige collared shirt', price: 699 },
  { name: 'men collared with white stripes shirt', price: 899 },
];

const seedClothes = async () => {
  const { MONGO_URI, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!MONGO_URI) throw new Error('MONGO_URI is not configured in server/.env');
  await mongoose.connect(MONGO_URI);

  const updates = await productModel.bulkWrite(products.map((product) => ({
    updateOne: {
      filter: { name: product.name },
      update: {
        $set: {
          price: product.price,
          category: product.category,
          subCategory: product.subCategory,
          sizes: product.sizes,
          bestSeller: product.bestSeller,
        },
      },
    },
  })));
  const legacyUpdates = await productModel.bulkWrite(existingCatalogPrices.map(({ name, price }) => ({
    updateMany: {
      filter: { name },
      update: { $set: { price } },
    },
  })));
  const existingProducts = await productModel
    .find({ name: { $in: products.map(({ name }) => name) } })
    .select('name')
    .lean();
  const existingNames = new Set(existingProducts.map(({ name }) => name));
  const newProducts = products.filter(({ name }) => !existingNames.has(name));

  if (newProducts.length === 0) {
    console.log(`Updated ${updates.modifiedCount + legacyUpdates.modifiedCount} catalog products; no new clothes needed.`);
    return;
  }

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error('Cloudinary credentials are not fully configured in server/.env');
  }
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
  });

  const productDocuments = [];
  for (const product of newProducts) {
    const imagePath = fileURLToPath(new URL(encodeURIComponent(product.filename), imageDirectory));
    const uploadedImage = await cloudinary.uploader.upload(imagePath, {
      folder: 'glace/products',
      resource_type: 'image',
    });

    productDocuments.push({
      name: product.name,
      description: product.description,
      price: product.price,
      image: [uploadedImage.secure_url],
      category: product.category,
      subCategory: product.subCategory,
      sizes: product.sizes,
      bestSeller: product.bestSeller,
      date: Date.now(),
    });
  }

  const insertedProducts = await productModel.insertMany(productDocuments);
  console.log(`Updated ${updates.modifiedCount + legacyUpdates.modifiedCount} catalog products and inserted ${insertedProducts.length} new clothes.`);
};

try {
  await seedClothes();
} catch (error) {
  console.error('Clothes import failed:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
