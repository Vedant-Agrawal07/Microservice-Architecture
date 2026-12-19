import expressAsyncHandler from "express-async-handler";
import Product from "../models/productModel.js";

const productFetch = expressAsyncHandler(async (req, res, next) => {
    try {
        const allProducts = await Product.find();
        res.status(200).send(allProducts);
    } catch (error) {
        console.log("COULD NOT FETCH PRODUCTS")
        res.status(500).send(error.message);

    }
});

const productSearch = expressAsyncHandler(async (req, res, next) => {
    const { keyword } = req.query;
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
            const err = new Error("Unable to find Products");
            err.status = 401;
            return next(err);
        }
    } catch (error) {
        console.log("COULD NOT FETCH PRODUCTS")
        res.status(500).send(error.message);
    }
});

const targetProduct = expressAsyncHandler(async (req, res, next) => {
    const { productId } = req.query;
    const singleProduct = await Product.findById(productId);
    try {
        if (singleProduct) {
            res.status(200).send(singleProduct);
        } else {
            const err = new Error("Product Doesn't Exist");
            err.status = 401;
            return next(err);
        }
    } catch (error) {
        console.log("COULD NOT FETCH PRODUCTS")
        res.status(500).send(error.message);
    }
})

const productList = expressAsyncHandler(async (req, res, next) => {
    const { productIdArr } = req.query;
    const ids = productIdArr ? productIdArr.split(",") : [];
    const productDataArr = await Product.find({
        _id: { $in: ids }
    });
    if (ids.length > 0) {
        if (productDataArr.length === ids.length) {

            res.status(200).json({ productDataArr });
        } else {

            res.status(401).json({
                msg: "Not all products exist in the database",
                productDataArr
            });
        }
    } else {
        const err = new Error("Products Don't Exist");
        err.status = 404;
        return next(err);
    }
})

export { productFetch, productSearch, targetProduct, productList };