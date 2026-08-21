import mongoose from "mongoose";
console.log(process.env.MONGO_URI)
const connectDB = async () => {
    try{
        const conn = await mongoose.connecct(process.env.MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology:true,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }

};

export default connectDB;