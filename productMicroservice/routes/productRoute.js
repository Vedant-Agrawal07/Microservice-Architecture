import express from "express";
import { productFetch, productSearch, targetProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", productFetch)
router.get("/find/:keyword", productSearch);
router.get("/find/:productId", targetProduct);

export default router;