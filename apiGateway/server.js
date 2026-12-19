import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import { createProxyMiddleware } from "http-proxy-middleware";
import authUser from "./middleware/authUser.js";
import errorHandler from "./middleware/errorHandler.js";
import notFoundHandler from "./middleware/notFoundHandler.js";

const app = express();
app.use(cors({ origin: "*" }));
dotenv.config();

app.use('/api/cart', authUser);
app.use('/api/order', authUser);

app.use(createProxyMiddleware({
    pathFilter: '/api/user',
    target: process.env.USER_BACKEND_URL,
    changeOrigin: true
}))

app.use(createProxyMiddleware({
    pathFilter: '/api/product',
    target: process.env.PRODUCT_BACKEND_URL,
    changeOrigin: true
}))

app.use(createProxyMiddleware({
    pathFilter: '/api/cart',
    target: process.env.CART_BACKEND_URL,
    changeOrigin: true
}))

app.use(createProxyMiddleware({
    pathFilter: '/api/order',
    target: process.env.ORDER_BACKEND_URL,
    changeOrigin: true
}))

app.use(express.json());

// Error handler
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server running on  PORT ${PORT}`);
})