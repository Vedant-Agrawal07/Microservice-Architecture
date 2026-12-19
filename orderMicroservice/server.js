import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import orderRoute from "./routes/orderRoute.js"
import errorHandler from "./middleware/errorHandler.js";
import notFoundHandler from "./middleware/notFoundHandler.js";


const app = express();
app.use(express.json());
app.use(cors({ origin: "*" }));
dotenv.config();

app.get("/" , (req , res)=>{
    res.status(200).send("ORDER MICROSERVICE RUNNING SUCCESSFULLY");
})

app.use("/api/order" , orderRoute);


// Error handler
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`server running on PORT ${PORT}`)
})
