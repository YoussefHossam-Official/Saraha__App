import { userModel } from "../../DB/models/user.model.js";
import { asyncHandler, successResponse } from "../../utils/respose.js";
import * as DBservice from "../../DB/db.service.js";
import {
  genrateHash,
  compareHash,
} from "../../utils/security/hash.security.js";
import { genrateToken } from "../../utils/security/token.security.js";

import { emailEvent } from "../../utils/events/email.event.js";
import { generateVerificationCode } from "../../utils/security/verificationCode.js";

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
  const signatureLevele = user.role !== roleEnum.user ? 'System' : 'Bearer'
  let signature ={accesssignature : undefined, refreshsignature : undefined}
  switch (signatureLevele) {
    case 'System':
      signature.accesssignature = process.env.REFRESH_SYSTEM_TOKEN_SINATURE;
      signature.refreshsignature = process.env.ACCESS_SYSTEM_TOKEN_EXPIRESIN;
      break;

    default:
      signature.accesssignature = process.env.ACCESS_USER_SINATURE;
      signature.refreshsignature = process.env.REFRESH_USER_TOKEN_EXPIRESIN;
      break;
  }
  const access_token = await genrateToken({
    payload: { id: user._id }
    , signature: signature.accesssignature
  })
  const refresh_token = await genrateToken({
    payload: { id: user._id },
    options: { expiresIn: 60 * 60 * 365 },
    signature: signature.refreshsignature
  })
  return successResponse({ res, message: "success", data: { access_token, refresh_token } });
});
//==================================================================================================\\
//   const access_token = jwt.sign({ id: user._id }, "db(^^$%#$@$^&*ks", {                          \\
//     expiresIn: 60 * 30,                                                                          \\
//     // 60 * 60 * 24, // 1 day                                                                    \\ 
//     // 1 hour = 60*60 //1year = 60*60*24*365                                                     \\
//   });                                                                                            \\
//   const refresh_token = jwt.sign({ id: user._id }, "db(^^$%#$@$^&*ks", {                         \\      
//     expiresIn: 60 * 60 * 365,                                                                    \\
//   });                                                                                            \\
//   return successResponse({ res, message: "success", data: { access_token ,refresh_token} });     \\
// });                                                                                              \\
//==================================================================================================\\

export const requestEmailCode = asyncHandler(async (req, res, next) => {
  const { email } = req.body;
  const user = await DBservice.findOne({ model: userModel, filter: { email } });
  if (!user) return next(new Error("user not found"), { cause: 404 });
  const now = new Date();
  if (user.emailVerificationBanUntil && user.emailVerificationBanUntil > now) {
    const waitMs = user.emailVerificationBanUntil - now;
    return next(new Error(`temporarily banned. try again in ${Math.ceil(waitMs/1000)}s`), { cause: 429 });
  }
  const code = generateVerificationCode(6);
  user.emailVerificationCode = code;
  user.emailVerificationExpiresAt = new Date(now.getTime() + 2 * 60 * 1000); // 2 minutes
  user.emailVerificationFailedAttempts = 0;
  await user.save();
  emailEvent.emit("sendVerificationCode", { email: user.email, code, minutes: 2 });
  return successResponse({ res, message: "verification code sent" });
});

export const confirmEmail = asyncHandler(async (req, res, next) => {
  const { email, code } = req.body;
  const user = await DBservice.findOne({ model: userModel, filter: { email } });
  if (!user) return next(new Error("user not found"), { cause: 404 });
  const now = new Date();
  if (user.emailVerificationBanUntil && user.emailVerificationBanUntil > now) {
    const waitMs = user.emailVerificationBanUntil - now;
    return next(new Error(`temporarily banned. try again in ${Math.ceil(waitMs/1000)}s`), { cause: 429 });
  }
  if (!user.emailVerificationCode || !user.emailVerificationExpiresAt || user.emailVerificationExpiresAt < now) {
    return next(new Error("code expired"), { cause: 400 });
  }
  if (String(code).trim() !== String(user.emailVerificationCode).trim()) {
    user.emailVerificationFailedAttempts = (user.emailVerificationFailedAttempts || 0) + 1;
    if (user.emailVerificationFailedAttempts >= 5) {
      user.emailVerificationBanUntil = new Date(now.getTime() + 5 * 60 * 1000); // 5 minutes
      user.emailVerificationFailedAttempts = 0; // optional reset at start of ban
    }
    await user.save();
    return next(new Error("invalid code"), { cause: 400 });
  }
  // success
  user.emailVerified = true;
  user.emailVerificationCode = undefined;
  user.emailVerificationExpiresAt = undefined;
  user.emailVerificationFailedAttempts = 0;
  user.emailVerificationBanUntil = undefined;
  await user.save();
  return successResponse({ res, message: "email confirmed" });
});
