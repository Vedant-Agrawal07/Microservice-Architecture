import mongoose from "mongoose";
import Product from "../models/productModel.js"
import { coreproducts } from "../Coreproducts.js";

const connectDb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MONGO DB CONNECTION: ${conn.connection.host}`);
        const productsList = await Product.find();
        if (productsList.length === 0) {
            await Product.insertMany(coreproducts);
            console.log("CORE PRODUCTS MISSING..... ADDING CORE PRODUCTS TO THE DB");
        } else {
            console.log("core products already exist");
        }
    } catch (error) {
        console.log(`ERROR ADDING CORE PRODUCTS`);
        process.exit();
    }
}

export default connectDb;