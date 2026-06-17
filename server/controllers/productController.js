import { v2 as cloudinary } from 'cloudinary';
import productModel from "../models/productModel.js"
import streamifier from "streamifier";

const addProduct = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ success: false, message: "Request body is empty." })
        }

        const { name, description, price, category, subCategory, sizes, bestSeller, bestseller, size } = req.body



        const image1 = req.files?.image1?.[0]
        const image2 = req.files?.image2?.[0]
        const image3 = req.files?.image3?.[0]
        const image4 = req.files?.image4?.[0]

        const images = [image1, image2, image3, image4].filter(Boolean)
        if (images.length === 0) {
            return res.status(400).json({ success: false, message: "Please upload at least one image." })
        }

        const maxSize = 10 * 1024 * 1024;
        for (const image of images) {
            if (image.size > maxSize) {
                return res.status(400).json({
                    success: false,
                    message: `"${image.originalname}" exceeds 10MB limit.`
                })
            }
        }

        const parseSizes = (value) => {
            if (Array.isArray(value)) return value.map(String).map(s => s.trim()).filter(Boolean)
            if (typeof value !== "string") return [String(value)].filter(Boolean)
            const trimmed = value.trim()
            if (!trimmed) return []
            try {
                const parsed = JSON.parse(trimmed)
                if (Array.isArray(parsed)) return parsed.map(String).map(s => s.trim()).filter(Boolean)
            } catch { }
            return trimmed.split(",").map(s => s.trim()).filter(Boolean)
        }

        const sizesArray = parseSizes(sizes ?? size)
        if (!sizesArray.length) {
            return res.status(400).json({ success: false, message: "Sizes must be a non-empty array or comma-separated string." })
        }

        const imagesUrl = await Promise.all(
            images.map((item) =>
                new Promise((resolve, reject) => {
                    const uploadStream = cloudinary.uploader.upload_stream(
                        {
                            resource_type: "image",
                            upload_preset: "ecommerce_preset",
                            timeout: 60000  // ← ADD THIS — 60 second timeout
                        },
                        (error, result) => {
                            if (error) reject(error);
                            else resolve(result.secure_url);
                        }
                    );
                    streamifier.createReadStream(item.buffer).pipe(uploadStream);
                })

            )

        );

        const bestSellerValue = bestSeller ?? bestseller
        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestSeller: bestSellerValue === true || bestSellerValue === "true",
            sizes: sizesArray,
            image: imagesUrl,
            date: Date.now()
        }

        const product = new productModel(productData);
        await product.save()
        res.json({ success: true, message: "Product Added" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: error.message })
    }
}

const listProducts = async (req, res) => {
    try {
        const products = await productModel.find({});
        res.json({ success: true, products })
    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: error.message })
    }
}

const removeProduct = async (req, res) => {

    try {
        await productModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Product Removed" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: error.message })
    }

}

const singleProduct = async (req, res) => {
    try {
        const { productId } = req.body;
        const product = await productModel.findById(productId);
        res.json({ success: true, product });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};




export { listProducts, addProduct, removeProduct, singleProduct }