import express from "express";
import { productFetch, productSearch, targetProduct, productList } from "../controllers/productController.js";

const router = express.Router();

router.get("/", productFetch) // all product fetch
router.get("/search", productSearch); // product fetch based on keyword/name  (this is a query api)
router.get("/target", targetProduct); // single product fetch  (this is a query api)
router.get("/productList", productList); // fetch product data from product id array  (this is a query api)
export default router;