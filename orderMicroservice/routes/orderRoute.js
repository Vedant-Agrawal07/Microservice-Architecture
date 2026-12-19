import express from "express";
import authUser from "../middleware/authUser.js";
import { fetchOrders, addOrder } from "../controllers/orderController.js"
const router = express.Router();
router.use(authUser);
router.get("/", fetchOrders);
router.post("/add", addOrder);

export default router;