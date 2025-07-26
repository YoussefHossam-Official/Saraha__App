import { userModel } from "../../DB/models/user.model.js";
import { asyncHandler, successResponse } from "../../utils/respose.js";
import * as DBservice from "../../DB/db.service.js";
import {
  genrateHash,
  compareHash,
} from "../../utils/security/hash.security.js";
// import { encrypt , decrypt } from "../../utils/security/encrypt.security.js";
import jwt from "jsonwebtoken";
export const signup = asyncHandler(async (req, res, next) => {
  const { firstName, lastName, password, email } = req.body;

  if (await DBservice.findOne({ model: userModel, filter: { email } })) {
    return next(new Error("user already exist"), { cause: 409 });
  }
  //hash password
  // const hashedPassword = await bcrypt.hashSync(password, 12) // to hash password
  const hashedPassword = await genrateHash({ plaintext: password });
  // const encmail = await encrypt ({plaintext :email})
  const [user] = await DBservice.create({
    model: userModel,
    data: [
      {
        firstName,
        lastName,
        password: hashedPassword,
        email,
      },
    ],
  });
  return successResponse({
    res,
    status: 201,
    message: "success",
    data: { user },
  });
});

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await DBservice.findOne({
    model: userModel,
    filter: { email },
  });

  if (!user) {
    return next(new Error("invalid login data", { cause: 404 }));
  }

  // const isMatch = bcrypt.compareSync(password, user.password); // to compare password
  const isMatch = await compareHash({
    plaintext: password,
    hashvalue: user.password,
  });
  if (!isMatch) {
    return next(new Error("invalid login Data"), { cause: 404 });
  }
  const token = jwt.sign({ id: user._id }, "db(^^$%#$@$^&*ks", {
    expiresIn: 60*60*24 // 1 day //1 hour = 60*60 //1year = 60*60*24*365
  });
  return successResponse({ res, message: "success", data: { token } });
});






