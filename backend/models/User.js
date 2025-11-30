import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    cart: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product'
        },
        size: {
            type: String,
            enum: ['S', 'M', 'L', 'XL'],
            required: true
        },
        quantity: {
            type: Number,
            default: 1,
            min: 1
        }
    }]
})

const users = mongoose.model('User',userSchema);

export default users 