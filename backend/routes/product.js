import express from 'express'
import Product from '../models/Product.js'

const router = express.Router()

router.post("/", async (req, res) => {
    const {name,desc,price,imgUrl,quantity} = req.body
    console.log("this is the password");
    console.log("pd");
    const newUser = new Product({name,desc,price,imgUrl,quantity})
    await newUser.save();
    // await user.save({name,email})
    console.log("product saved successfully");
})


// GET PRODUCTS WITH FILTERS & PAGINATION
router.get("/", async (req, res) => {
    console.log("get route working for products") 
    try {
        const { 
            search, 
            category, 
            size, 
            minPrice, 
            maxPrice, 
            page = 1, 
            limit = 10 
        } = req.query;

        // Build filter object
        let filter = {};

        // Search filter (name or description)
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Category filter
        if (category) {
            filter.category = category;
        }

        // Size filter  
        if (size) {
            filter.sizes = size;
        }

        // Price range filter
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = parseFloat(minPrice);
            if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
        }

        // Pagination
        const skip = (page - 1) * limit;

        // Execute query
        const products = await Product.find(filter)
            .skip(skip)
            .limit(parseInt(limit))
            .sort({ createdAt: -1 });

        const total = await Product.countDocuments(filter);

        res.json({
            products,
            currentPage: parseInt(page),
            totalPages: Math.ceil(total / limit),
            totalProducts: total
        });

    } catch (error) {
        console.error("Get products error:", error);
        res.status(500).json({ message: "Server error fetching products" });
    }
});


export default router