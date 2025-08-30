import mongoose from "mongoose";

let connected = false;

const connectDB = async () => {
  mongoose.set("strictQuery", true);

  // If the db is connected already dont connect

  if (connected) {
    console.log("MongoDB is already connected!!");
  }

  // Connect to MongoDB
  try {
    await mongoose.connect(process.env.MONGO_URI);
    connected = true;
    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error);
  }
};

export default connectDB;
