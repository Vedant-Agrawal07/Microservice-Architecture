import express from "express";
import { productFetch, productSearch, targetProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", productFetch)
router.get("/search/:keyword", productSearch);
router.get("/target/:productId", targetProduct);

export default router;