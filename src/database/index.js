import mongoose from "mongoose";
import {DB_NAME} from "../constants.js"

const connectDB=async()=>{
    try {

     const connectInstance = await mongoose.connect(
       `${process.env.MONGODB_URL}/${DB_NAME}`
     );

     console.log(`MongoDb Connected !! DB HOST: ${connectInstance.connection.host}`);

    } catch (error) {
        console.log(`MongoDB Connect Failed ${error}`);
        process.exit(1);
    }
}
export default connectDB;
