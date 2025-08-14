import { asyncHandler, successResponse } from "../../utils/respose.js";
export const getProfile = asyncHandler(async (req, res, next) => {
  return successResponse({ res, message: "success", data: {user : req.user } });
});
