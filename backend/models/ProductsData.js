// const mongoose = require("mongoose");
import mongoose  from "mongoose";
import product from "./Product.js"; // adjust path to your model

async function seed() {
  try {
    await mongoose.connect("mongodb://localhost:27017/Products");
    console.log("connected to the database successfully");
    const products = [
    { 
        name: "Classic Cotton T-Shirt", 
        description: "Comfortable cotton t-shirt for everyday wear", 
        price: 19.99, 
        imageUrl: "/images/img1.jpg", 
        category: "Men", 
        sizes: ["S", "M", "L", "XL"],
        quantity: 50 
    },
    { 
        name: "Denim Jacket", 
        description: "Stylish denim jacket for casual outings", 
        price: 59.99, 
        imageUrl: "/images/img2.jpg", 
        category: "Women", 
        sizes: ["S", "M", "L"],
        quantity: 30 
    },
    { 
        name: "Kids Hoodie", 
        description: "Warm and cozy hoodie for children", 
        price: 34.99, 
        imageUrl: "/images/img3.jpg", 
        category: "Kids", 
        sizes: ["XS", "S", "M"],
        quantity: 40 
    },
    { 
        name: "Men's Running Shorts", 
        description: "Lightweight shorts for athletic activities", 
        price: 29.99, 
        imageUrl: "/images/img4.jpg", 
        category: "Men", 
        sizes: ["S", "M", "L", "XL"],
        quantity: 35 
    },
    { 
        name: "Women's Summer Dress", 
        description: "Floral print dress perfect for warm weather", 
        price: 45.99, 
        imageUrl: "/images/img5.jpg", 
        category: "Women", 
        sizes: ["S", "M", "L"],
        quantity: 25 
    },
    { 
        name: "Kids Jeans", 
        description: "Durable denim jeans for active children", 
        price: 24.99, 
        imageUrl: "/images/img6.jpg", 
        category: "Kids", 
        sizes: ["XS", "S", "M", "L"],
        quantity: 45 
    },
    { 
        name: "Men's Polo Shirt", 
        description: "Classic polo shirt for casual occasions", 
        price: 39.99, 
        imageUrl: "/images/img7.jpg", 
        category: "Men", 
        sizes: ["S", "M", "L", "XL", "XXL"],
        quantity: 30 
    },
    { 
        name: "Women's Leggings", 
        description: "Stretchy and comfortable leggings for yoga or casual wear", 
        price: 25.99, 
        imageUrl: "/images/img8.jpg", 
        category: "Women", 
        sizes: ["S", "M", "L"],
        quantity: 50 
    },
    { 
        name: "Kids Winter Jacket", 
        description: "Insulated jacket for cold weather protection", 
        price: 49.99, 
        imageUrl: "/images/img9.jpg", 
        category: "Kids", 
        sizes: ["XS", "S", "M"],
        quantity: 20 
    },
    { 
        name: "Men's Dress Shirt", 
        description: "Formal shirt for business or special events", 
        price: 54.99, 
        imageUrl: "/images/img10.jpg", 
        category: "Men", 
        sizes: ["S", "M", "L", "XL"],
        quantity: 25 
    },
    { 
        name: "Women's Blouse", 
        description: "Elegant blouse for office or evening wear", 
        price: 42.99, 
        imageUrl: "/images/img11.jpg", 
        category: "Women", 
        sizes: ["XS", "S", "M", "L"],
        quantity: 30 
    },
    { 
        name: "Kids T-Shirt Pack", 
        description: "Set of 3 colorful t-shirts for everyday wear", 
        price: 32.99, 
        imageUrl: "/images/img12.jpg", 
        category: "Kids", 
        sizes: ["XS", "S", "M"],
        quantity: 40 
    },
    { 
        name: "Men's Sweater", 
        description: "Warm knit sweater for winter season", 
        price: 65.99, 
        imageUrl: "/images/img13.jpg", 
        category: "Men", 
        sizes: ["S", "M", "L", "XL"],
        quantity: 20 
    },
    { 
        name: "Women's Cardigan", 
        description: "Lightweight cardigan perfect for layering", 
        price: 38.99, 
        imageUrl: "/images/img14.jpg", 
        category: "Women", 
        sizes: ["S", "M", "L"],
        quantity: 35 
    },
    { 
        name: "Kids Pajama Set", 
        description: "Comfortable pajamas with fun patterns", 
        price: 22.99, 
        imageUrl: "/images/img15.jpg", 
        category: "Kids", 
        sizes: ["XS", "S", "M", "L"],
        quantity: 30 
    },
    { 
        name: "Men's Jeans", 
        description: "Classic straight-fit denim jeans", 
        price: 49.99, 
        imageUrl: "/images/img16.jpg", 
        category: "Men", 
        sizes: ["S", "M", "L"],
        quantity: 40 
    },
    { 
        name: "Women's Skirt", 
        description: "A-line skirt for versatile styling", 
        price: 35.99, 
        imageUrl: "/images/img17.jpg", 
        category: "Women", 
        sizes: ["S", "M", "L"],
        quantity: 25 
    },
    { 
        name: "Kids Raincoat", 
        description: "Waterproof raincoat with hood", 
        price: 28.99, 
        imageUrl: "/images/img18.jpg", 
        category: "Kids", 
        sizes: ["XS", "S", "M"],
        quantity: 35 
    },
    { 
        name: "Men's Athletic Pants", 
        description: "Moisture-wicking pants for workouts", 
        price: 44.99, 
        imageUrl: "/images/img19.jpg", 
        category: "Men", 
        sizes: ["S", "M", "L", "XL"],
        quantity: 30 
    },
    { 
        name: "Women's Swimwear", 
        description: "Two-piece swimsuit for beach or pool", 
        price: 52.99, 
        imageUrl: "/images/img20.jpg", 
        category: "Women", 
        sizes: ["S", "M", "L"],
        quantity: 20 
    }
];

    await product.insertMany(products);

    console.log("✅ Products inserted successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
