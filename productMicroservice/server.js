import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import connectDb from "./db/connectDb.js";
import errorHandler from "./middleware/errorHandler.js";
import notFoundHandler from "./middleware/notFoundHandler.js";
import productRoute from "./routes/productRoute.js"
const app = express();
app.use(express.json());
app.use(cors({ origin: "*"}));
dotenv.config();
connectDb();

app.get("/", (req, res) => {
    res.status(200).send("PRODUCT MICROSERVICE RUNNING SUCCESSFULLY")
})

app.use("/api/product", productRoute);

// Error handler
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server running on PORT ${PORT}`);
})