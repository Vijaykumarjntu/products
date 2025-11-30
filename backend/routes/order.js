// import express from 'express'
// import Order from '../models/Order.js'
// import User from '../models/User.js'
// import auth from '../middleware/auth.js'

// const router = express.Router()


import express from 'express'
import Order from '../models/Order.js'
import User from '../models/User.js'
import auth from '../middleware/auth.js'
import { sendOrderConfirmationEmail } from '../utils/emailService.js'

const router = express.Router()

// CREATE ORDER (Checkout)
router.post("/", auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).populate('cart.product');
        
        if (user.cart.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        // Calculate total and prepare order items
        const items = user.cart.map(item => ({
            product: item.product._id,
            size: item.size,
            quantity: item.quantity,
            price: item.product.price
        }));

        const totalAmount = items.reduce((total, item) => total + (item.price * item.quantity), 0);

        // Create order
        const order = await Order.create({
            user: req.user.userId,
            items,
            totalAmount
        });

        // Populate order for email
        const populatedOrder = await Order.findById(order._id).populate('items.product');

        // Send confirmation email
        try {
            await sendOrderConfirmationEmail(user.email, populatedOrder, user.name);
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
            // Don't fail the order if email fails
        }

        // Clear user's cart
        user.cart = [];
        await user.save();

        res.status(201).json({
            message: "Order created successfully",
            order
        });

    } catch (error) {
        console.error("Checkout error:", error);
        res.status(500).json({ message: "Server error during checkout" });
    }
});



// CREATE ORDER (Checkout)
// router.post("/", auth, async (req, res) => {
//     try {
//         const user = await User.findById(req.user.userId).populate('cart.product');
        
//         if (user.cart.length === 0) {
//             return res.status(400).json({ message: "Cart is empty" });
//         }

//         // Calculate total and prepare order items
//         const items = user.cart.map(item => ({
//             product: item.product._id,
//             size: item.size,
//             quantity: item.quantity,
//             price: item.product.price
//         }));

//         const totalAmount = items.reduce((total, item) => total + (item.price * item.quantity), 0);

//         // Create order
//         const order = await Order.create({
//             user: req.user.userId,
//             items,
//             totalAmount
//         });

//         // Clear user's cart
//         user.cart = [];
//         await user.save();

//         res.status(201).json({
//             message: "Order created successfully",
//             order
//         });

//     } catch (error) {
//         console.error("Checkout error:", error);
//         res.status(500).json({ message: "Server error during checkout" });
//     }
// });


// GET USER ORDERS
router.get("/", auth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.userId })
            .populate('items.product')
            .sort({ orderDate: -1 });

        res.json(orders);
    } catch (error) {
        console.error("Get orders error:", error);
        res.status(500).json({ message: "Server error fetching orders" });
    }
});

// GET SINGLE ORDER
router.get("/:orderId", auth, async (req, res) => {
    try {
        const order = await Order.findById(req.params.orderId)
            .populate('items.product')
            .populate('user', 'name email');

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Check if order belongs to user
        if (order.user._id.toString() !== req.user.userId) {
            return res.status(403).json({ message: "Access denied" });
        }

        res.json(order);
    } catch (error) {
        console.error("Get order error:", error);
        res.status(500).json({ message: "Server error fetching order" });
    }
});

export default router;