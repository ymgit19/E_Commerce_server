//handling the connectivity between the backend and the database through connectivity string from mongoose
import mongoose from 'mongoose';

const connectDB = () => {   
    try{
        // mongodb://localhost:27017/dkart
        mongoose.connect("mongodb+srv://ymgithub19_db_user:OUH6u4MueIvYLOYN@ecommercedb.mwp9mkt.mongodb.net/?appName=ECommerceDB")
        console.log("MongoDB connected successfully");
        
    }
    catch(err){
        console.error("MongoDB connection failed", err);
    }

}
export default connectDB;
