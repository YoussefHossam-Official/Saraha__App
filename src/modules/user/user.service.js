import { userModel } from "../../DB/models/user.model.js";
import { decrypt } from "../../utils/security/encrypt.security.js";
import bcrypt from "bcryptjs";
import * as DBservice from "../../DB/db.service.js";
import { asyncHandler, successResponse } from "../../utils/respose.js";
export const getProfile = asyncHandler(async (req, res, next) => {
  const user = await DBservice.findByID({
    model: userModel,
    id: req.params.id,
  });
  
  user.email = await decrypt({ ciphertext: user.email });
  return successResponse({ res, message: "success", data: { user } });
});
