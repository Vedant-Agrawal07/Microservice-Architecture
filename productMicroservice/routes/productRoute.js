import express from "express";
import { productFetch, productSearch, targetProduct , productList } from "../controllers/productController.js";

const router = express.Router();

router.get("/", productFetch) // all product fetch
router.get("/search/:keyword", productSearch); // product fetch based on keyword/name
router.get("/target/:productId", targetProduct); // single product fetch
router.get("/productList" , productList); // fetch product data from product id array
export default router;