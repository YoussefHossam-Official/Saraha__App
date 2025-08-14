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
