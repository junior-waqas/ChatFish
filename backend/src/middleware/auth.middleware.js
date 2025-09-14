import jwt from "jsonwebtoken"
import User from "../models/user.model.js"

export const protectRoute = async(req,res,next)=>{

    try {
        const token = req.cookies.jwt

        if(!token){
            return res.status(401).json({message:"unathourized no token provided"})
        }
        
        //decoded will rest us userId which was payload, issued date , and expiry date 
        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        if(!decoded){
             return res.status(401).json({message:"Invalid token"})
        }
        
        //we will get all the fields regarding user except password
        const user = await User.findById(decoded.userId).select("-password")

        if(!user){
             return res.status(404).json({message:"user not found"})
        }

        //if the user exists add the user to the request body and move to next
        req.user = user 

        next()



    } catch (error) {
        console.log("Error in protectRoute", error.message)
         return res.status(500).json({message:"Internal error"})
    }
}