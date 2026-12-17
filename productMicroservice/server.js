import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import connectDb from "./db/connectDb.js";
const app = express();
app.use(express.json());
app.use(cors({ origin: "*", credentials: true }));
dotenv.config();
connectDb();

app.get("/", (req, res) => {
    res.status(200).send("PRODUCT MICROSERVICE RUNNING SUCCESSFULLY")
})

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server running on PORT ${PORT}`);
})