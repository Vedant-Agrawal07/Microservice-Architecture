import express from "express";
import dotenv from "dotenv"
import cors from "cors"

const app = express();

app.get("/", (req, res) => {
    res.status(200).send("CART MICROSERVICE RUNNING SUCCESFULLY");
})

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`server running on PORT ${PORT}`);
})