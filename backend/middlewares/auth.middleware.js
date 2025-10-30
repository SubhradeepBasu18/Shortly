import { errorResponse } from "../utils/errorResponse.js";
import { getUserById } from "../utils/helper.js";
import jwt from "jsonwebtoken";

export const verifyToken = async(req, res, next) => {

    try {
        const token = req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");
    
        if (!token) {
            return res.status(401).json({ message: "Access Denied. No token provided." });
        }

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        const user = await getUserById(decodedToken?.id);

        if (!user) {
            return res.status(401).json({ message: "Invalid token. User does not exist." });
        }

        console.log("Access Granted!");
        
        req.user = user;
        next();
    
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Server Error';
        return errorResponse(res, 500, {message: errorMessage});
    }
    
}