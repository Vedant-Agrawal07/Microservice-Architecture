import express from "express";
import { fetchCart, addToCart, removeProductFromCart, deleteCart, updateDelivery, updateQuantity } from "../controllers/cartController.js"
import authUser from "../middleware/authUser.js";
const router = express.Router();

router.use(authUser);

router.get("/", fetchCart) //fetch cart
router.post("/add", addToCart) //add to cart / create cart
router.delete("/delete", deleteCart) //delete cart
router.post("/remove", removeProductFromCart) //remove product from cart
router.put("/updateQuantity", updateQuantity) //update product quantity from cart
router.put("/updateDelivery", updateDelivery) //update product delivery option id from cart

export default router;