import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MONGO DB CONNECTION: ${conn.connection.host}`);

    } catch (error) {
        console.log(`error is ${error.message}`);
        process.exit();
    }
}

export default connectDb;