import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("user service running sucessfully")
})

const PORT = 5011;
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})