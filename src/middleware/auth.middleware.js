<<<<<<< HEAD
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

=======
import userModel from "../DB/model/user.model.js";
import { asyncHandler } from "../utils/error/error.js";
import { verifyToken } from "../utils/security/token.js";

export const userRoles={
    user:"User",
    admin:"Admin"
}
export const authentication = ()=>{
 return asyncHandler(
    async(req,res,next)=>{
        const {authorization}=req.headers;
        if (!authorization) {
         return next(new Error('Authorization header is missing',{cause:401})) 
     }
        const [bearer,token]=authorization.split(" ") ||[]
        if(!bearer || !token){
         return next(new Error('In-valid token parts'))
        }
        
        let signature = undefined
        switch (bearer) {
                case 'admin':
                signature= process.env.TOKEN_SIGNATURE_ADMIN
                break;
                case 'Bearer':
                    signature= process.env.TOKEN_SIGNATURE
                break;
            default:
                break;
        }
        
        const decoded = verifyToken({token,signature})
        if(!decoded?.id){
            return next(new Error('In-valid token payload',{cause:400}))
        }
        const user = await userModel.findById(decoded.id)
        if(!user){
            return next(new Error('not register account',{cause:404}))
        }
              
        if(user.changePasswordTime?.getTime()>=decoded.iat *1000){
            return next(new Error("In-valid credentials",{cause:400}))
        }
    
        req.user=user;
        return next()
     } 
 )
       
   }


export const authorization = (accessRoles=[])=>{
    return asyncHandler(
        async(req,res,next)=>{
        if(!accessRoles.includes(req.user.role)){
            return next(new Error('un authorized account',{cause:403}))
        }

         return next()
      }) 
   }
>>>>>>> ca7f91de6b36c1dddbdd53c6367332f3bcd41985
