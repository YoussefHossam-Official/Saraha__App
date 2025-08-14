import mongoose from "mongoose";
const checkConnection = async () => {
  try {
    const uri = process.env.DB_URI;
    mongoose.connect(uri);
    console.log("DB connected");
  } catch (error) {
    console.log("DB not connected", error.message);
  }
};
export default checkConnection;
