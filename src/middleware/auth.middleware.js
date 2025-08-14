import { asyncHandler } from "../utils/respose.js";
import * as DBservice from "../DB/db.service.js";
import { userModel } from "../DB/models/user.model.js";
import { verifyToken } from "../utils/security/token.security.js";
export const authenticateion = () => {
  return asyncHandler(async (req, res, next) => {
    const { authorization } = req.headers;
    const { bearer, token } = authorization?.split(" ") || {}
    if (!bearer || !token) {
      return next(new Error("invalid token parts", { cause: 400 }));
    }
    

    /**
     * Verify the token and decode the payload
     */
    // const decoded = await jwt.verify(authorization, "db(^^$%#$@$^&*ks");
    const decoded = await verifyToken({ token: authorization });
    if (!decoded) {
      return next(new Error("invalid token", { cause: 400 }));
    }
    /**
     * Check if the user is registered
     */
    const user = await DBservice.findOne({
      model: userModel,
      filter: { _id: decoded.id },
    });
    if (!user) {
      return next(new Error("not register account", { cause: 400 }));
    }
    /**
     * Add the user to the request object
     */

    req.user = user;
    /**
     * Call the next middleware
     */

    return next();
  });
};

