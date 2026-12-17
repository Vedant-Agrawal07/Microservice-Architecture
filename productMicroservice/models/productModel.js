import mongoose from "mongoose";

const productModel = mongoose.Schema({
    image: { type: String, required: [true, "Please provide image Location"], trim: true },
    name: { type: String, required: [true, "Name is Required"], trim: true },
    rating: {
        stars: { type: Number, default: 0 },
        count: { type: Number, default: 0 },
    },
    price: { type: Number, required: [true, "Please provide a Price"] },
    keywords: [{ type: String }],

});

const Product = mongoose.model('Product', productModel);
export default Product;