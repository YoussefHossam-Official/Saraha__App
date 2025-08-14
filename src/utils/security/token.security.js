import jwt from "jsonwebtoken";
export const genrateToken = async ({
  payload = {},
  signature = process.env.ACCESS_USEER_TOKEN_SIGNATURE,
  options = { expiresIn: 60 * 60 * 24 },
} = {}) => {
  return jwt.sign(payload, signature, options);
};
export const verifyToken = async ({
  token = "",
  signature = process.env.ACCESS_USEER_TOKEN_SIGNATURE,
} = {}) => {
  return await jwt.verify(token, signature);
};

//================================================================//
//what is Bearer token                                            // 
// Bearer Token: a type of access token used for authentication   //
// Sent in the header like: Authorization: Bearer <token>         //       
// Whoever holds it can access the resource (like cash)           //
// Must be kept secret and sent over HTTPS only                   //
//================================================================//

