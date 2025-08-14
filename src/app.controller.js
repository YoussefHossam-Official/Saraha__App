<<<<<<< HEAD
import express from "express";
import checkConnection from "./DB/db.conniction.js";
import authService from "./modules/auth/auth.controller.js";
import userService from "./modules/user/user.controller.js";
import { glopalErorrHander } from "./utils/respose.js";

const bootstab = () => {
  const app = express(),
    port = process.env.PORT || 5000;
  app.use(express.json());
  //DB
  checkConnection();
  //auth
  app.use("/auth", authService);
  //user
  app.use("/user", userService);
  //404
  app.use("{/*lol}", (req, res, next) => {
    res.json({
      message: "inalid url",
    });
  });
  //erorr
  app.use(glopalErorrHander);
  //server
  app.listen(port, () => {
    console.log(`Example app listening at port${port}`);
  });
};
export default bootstab;
=======
import connectDB from "./DB/connection.js"
import authController from './modules/auth/auth.controller.js'
import userController from './modules/user/user.controller.js'
import messageController from './modules/message/message.controller.js'
import cors from 'cors'
import { globalErrorHandling } from "./utils/error/error.js"
const bootstrap =(app,express)=>{

    app.use(cors())
    //convert buffer json data
    app.use(express.json())

    //application routing 
    app.get("/",(req,res,next)=>{
        return res.status(200).json({message:"Welcome in node.js project powered by express and ES6"})
    })
    app.use("/auth",authController)
    app.use("/user",userController)
    app.use("/message",messageController)
    app.all("*",(req,res,next)=>{
        return res.status(404).json({message:"In-valid routing"})
    })

    //error handling 
    app.use(globalErrorHandling)  

    //DB 
    connectDB()
    
}
export default bootstrap
>>>>>>> ca7f91de6b36c1dddbdd53c6367332f3bcd41985
