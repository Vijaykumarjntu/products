import express from 'express'
import User from '../models/User.js'
import Product from '../models/Product.js'
import auth from '../authMiddleware.js' // We'll create this for protected routes

const router = express.Router()

// GET CART - Protected route
router.get("/", auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).populate('cart.product');
        res.json(user.cart);
    } catch (error) {
        console.error("Get cart error:", error);
        res.status(500).json({ message: "Server error fetching cart" });
    }
});

// ADD TO CART - Protected route
router.post("/add", auth, async (req, res) => {
    try {
        const { productId, size, quantity = 1 } = req.body;

        // Check if product exists
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Check if size is available
        if (!product.sizes.includes(size)) {
            return res.status(400).json({ message: "Size not available for this product" });
        }

        const user = await User.findById(req.user.userId);
        
        // Check if item already in cart
        const existingItemIndex = user.cart.findIndex(
            item => item.product.toString() === productId && item.size === size
        );

        if (existingItemIndex > -1) {
            // Update quantity if already exists
            user.cart[existingItemIndex].quantity += quantity;
        } else {
            // Add new item to cart
            user.cart.push({ product: productId, size, quantity });
        }

        await user.save();
        await user.populate('cart.product');

        res.json({
            message: "Item added to cart",
            cart: user.cart
        });

    } catch (error) {
        console.error("Add to cart error:", error);
        res.status(500).json({ message: "Server error adding to cart" });
    }
});

// UPDATE CART ITEM - Protected route
router.put("/:itemId", auth, async (req, res) => {
    try {
        const { quantity } = req.body;
        const user = await User.findById(req.user.userId);

        const cartItem = user.cart.id(req.params.itemId);
        if (!cartItem) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        if (quantity <= 0) {
            // Remove item if quantity is 0 or less
            cartItem.remove();
        } else {
            cartItem.quantity = quantity;
        }

        await user.save();
        await user.populate('cart.product');

        res.json({
            message: "Cart updated",
            cart: user.cart
        });

    } catch (error) {
        console.error("Update cart error:", error);
        res.status(500).json({ message: "Server error updating cart" });
    }
});

// REMOVE FROM CART - Protected route
router.delete("/:itemId", auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        
        const cartItem = user.cart.id(req.params.itemId);
        if (!cartItem) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        cartItem.remove();
        await user.save();

        res.json({
            message: "Item removed from cart",
            cart: user.cart
        });

    } catch (error) {
        console.error("Remove from cart error:", error);
        res.status(500).json({ message: "Server error removing from cart" });
    }
});

export default router