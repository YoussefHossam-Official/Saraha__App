import mongoose from "mongoose";
const checkConnection = async () => {
  try { 
    mongoose.connect("mongodb://localhost:27017/sarahaApp");
    console.log("DB connected");
  } catch (error) {
    console.log("DB not connected", error.message);
  }
};
export default checkConnection;
