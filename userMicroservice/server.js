import express from "express";
import dotenv from "dotenv";
import userRoute from "./routes/userRoute.js"
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
const app = express();
app.use(express.json());
app.use(cors({ origin: "*", credentials: true }));
dotenv.config();
// app.use(authUser);
app.get("/", (req, res) => {
    res.send("user service running sucessfully")
})

app.use("/api/user", userRoute);
app.use(errorHandler);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})