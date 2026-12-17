import expressAsyncHandler from "express-async-handler";
import Product from "../models/productModel.js";

const productFetch = expressAsyncHandler(async (req, res) => {
    try {
        const allProducts = await Product.find();
        res.status(200).send(allProducts);
    } catch (error) {
        console.log("COULD NOT FETCH PRODUCTS")
        res.status(500).send(error.message);
    }
});

const productSearch = expressAsyncHandler(async (req, res) => {
    const { keyword } = req.params;
    const resultProducts = await Product.find({
        $or: [
            { name: { $regex: keyword, $options: "i" } },
            { keywords: { $regex: keyword, $options: "i" } }
        ]
    })

    try {
        if (resultProducts.length > 0) {
            res.status(200).send(resultProducts);
        } else {
            res.status(401).send("Unable to find Products");
        }
    } catch (error) {
        console.log("COULD NOT FETCH PRODUCTS")
        res.status(500).send(error.message);
    }
});

const targetProduct = expressAsyncHandler(async (req, res) => {
    const { productId } = req.params;
    const singleProduct = await Product.findById(productId);
    try {
        if (singleProduct) {
            res.status(200).send(singleProduct);
        } else {
            res.status(401).send("Product Doesnt Exist");
        }
    } catch (error) {
        console.log("COULD NOT FETCH PRODUCTS")
        res.status(500).send(error.message);
    }
})

export { productFetch, productSearch, targetProduct };