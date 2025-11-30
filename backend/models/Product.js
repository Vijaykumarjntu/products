// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//     name:String,
//     desc:String,
//     price:Number,
//     imgUrl:String,
//     quantity:Number 
// })

// const products = mongoose.model('Product',productSchema);

// export default products 

import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true }, // Changed from 'desc'
    price: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, required: true }, // Changed from 'imgUrl'
    category: { 
        type: String, 
        enum: ['Men', 'Women', 'Kids'], // Added category as per requirements
        required: true 
    },
    sizes: [{ // Added sizes array as per requirements
        type: String, 
        enum: ['XS','S', 'M', 'L', 'XL','XXL']
    }],
    quantity: { type: Number, default: 0 } // Better default
})

const Product = mongoose.model('Product', productSchema);
export default Product