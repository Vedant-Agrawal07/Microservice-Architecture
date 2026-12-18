import client from "../db/redisConnect.js";
import expressAsyncHandler from "express-async-handler"
import axios from "axios"

const productDataFetch = expressAsyncHandler(async (productIdList) => {
    try {
        const response = await axios.get(`${process.env.PRODUCT_BACKEND_URL}/api/product/productList`, {
            params: { productIdArr: productIdList },
        })
        return (response.data.productDataArr);
    } catch (error) {
        console.error(error.response?.data || error.message);
    }
})

const updatedCartReturn = async (payload, res, next) => {
    const newCart = await client.hGetAll(payload);
    const cartProductArr = JSON.parse(newCart.products);
    let productIdArr = [];
    cartProductArr.forEach(product => (
        productIdArr.push(product.productId)
    ))
    let productDataArr = await productDataFetch(productIdArr);

    productDataArr = productDataArr.map(productData => {
        const cartProduct = cartProductArr.find(cartProductData => cartProductData.productId.toString() === productData._id.toString());
        return ({
            ...productData,
            quantity: cartProduct.quantity,
            deliveryOptionId: cartProduct.deliveryOptionId
        })
    })
    let cart_final = { products: productDataArr };

    if (cart_final) {
        res.status(201).send(cart_final);
    } else {
        const err = new Error("UNABLE TO ADD TO CART");
        err.status = 401;
        return next(err);
    }
}

const fetchCart = expressAsyncHandler(async (req, res, next) => {
    // user_id will be via the auth middleware (present in the userMicroservice)
    const payload = (req.user).toString();
    // const fetchCart = await client.hGetAll(payload);
    // the productId will be populated at the frontend side by calling the productMicroservice
    try {
        // if (fetchCart) {
        //     res.status(200).json(fetchCart);
        // } else {
        //     const err = new Error("Unable to fetch cart");
        //     err.status = 401;
        //     return next(err);
        //     // res.status(401).send("Unable to fetch cart")
        // }
        await updatedCartReturn(payload, res, next);
    } catch (error) {
        throw new Error("server error");
    }
});

const addToCart = expressAsyncHandler(async (req, res, next) => {
    const { productId, quantity } = req.body;
    const payload = (req.user).toString();

    // check for existing cart
    const existingCart = await client.hGetAll(payload);

    if (Object.keys(existingCart).length > 0) {

        let productArr = JSON.parse(existingCart.products);

        // check if thsi product is already in the cart or not
        let existingProduct = productArr.find((product) => (product.productId.toString() === productId.toString()));

        if (existingProduct) {
            existingProduct.quantity += quantity;
            await client.hSet(payload, { products: JSON.stringify(productArr) });
        }

        // product doesnt exist in the cart
        else {
            // let productDataList = await productDataFetch([productId]);
            let newProduct = {
                productId: productId,
                quantity: quantity,
                deliveryOptionId: "1"
            }

            productArr.push(newProduct);

            await client.hSet(payload, { products: JSON.stringify(productArr) });
        }

    }
    // else create a new cart
    else {
        // fetch product data from product id
        // let productDataList = await productDataFetch([productId]);

        let productArr = [{ productId: productId, quantity: quantity, deliveryOptionId: "1" }];

        let redisProductArr = JSON.stringify(productArr);

        await client.hSet(payload, { products: redisProductArr });
    }
    await updatedCartReturn(payload, res, next);

})

const deleteCart = expressAsyncHandler(async (req, res, next) => {
    const payload = (req.user).toString();
    const deletedCart = await client.del(payload);
    if (deletedCart) {
        res.status(200).send("CART DELETED");
    } else {
        const err = new Error("Unable to delete cart");
        err.status = 400;
        return next(err);
    }
})

const removeProductFromCart = expressAsyncHandler(async (req, res, next) => {
    const { productId } = req.body;
    const payload = (req.user).toString();
    const existingCart = await client.hGetAll(payload);
    try {
        let productArr = JSON.parse(existingCart.products);

        let updatedProductArr = productArr.filter((product) => (product.productId.toString() != productId.toString()));

        let redisProductArr = JSON.stringify(updatedProductArr);

        await client.hSet(payload, { products: redisProductArr });

        await updatedCartReturn(payload, res, next);

    } catch (error) {
        res.status(401).send("UNABLE TO REMOVE PRODUCT")
    }
})

const updateQuantity = expressAsyncHandler(async (req, res, next) => {

    const { productId, quantity } = req.body;
    const payload = (req.user).toString();

    const existingCart = await client.hGetAll(payload);
    try {
        let productArr = JSON.parse(existingCart.products);

        let existingProduct = productArr.find((product) => (product.productId.toString() === productId.toString()));
        existingProduct.quantity = quantity;

        let redisProductArr = JSON.stringify(productArr);

        await client.hSet(payload, { products: redisProductArr });

        await updatedCartReturn(payload, res, next);

    } catch (error) {
        res.status(401).send("UNABLE TO UPDATE PRODUCT QUANTITY")
    }
})

const updateDelivery = expressAsyncHandler(async (req, res, next) => {
    const { productId, optionId } = req.body;
    const payload = (req.user).toString();

    const existingCart = await client.hGetAll(payload);
    try {
        let productArr = JSON.parse(existingCart.products);

        let existingProduct = productArr.find((product) => (product.productId.toString() === productId.toString()));
        existingProduct.deliveryOptionId = optionId;

        let redisProductArr = JSON.stringify(productArr);

        await client.hSet(payload, { products: redisProductArr });

        await updatedCartReturn(payload, res, next);

    } catch (error) {
        res.status(401).send("UNABLE TO UPDATE PRODUCT DELIVERY OPTION ID")
    }
})

export { fetchCart, addToCart, removeProductFromCart, deleteCart, updateDelivery, updateQuantity };