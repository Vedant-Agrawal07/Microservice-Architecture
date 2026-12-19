import expressAsyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";


const authUser = expressAsyncHandler(async (req, res, next) => {
    try {
        const reqAuth = req.headers.authorization;
        if (reqAuth && reqAuth.startsWith('Bearer')) {
            const token = reqAuth.split(' ')[1];
            const payload = jwt.verify(token, process.env.JWT_SECRET)
            console.log("token is valid and not expired")
            req.user = payload.id;
            next();
        } else {
            const err = new Error("Authorization Token missing");
            err.status = 401;
            return next(err);
        }
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            console.log("Token expired . Login Required")
            res.status(401).send({
                error: "Token Expired",
                action: "Login Required",
                expiredAt: error.expiredAt
            })
        } else {
            console.log('Token is invalid:');
            const err = new Error("Invalid Token");
            err.status = 401;
            return next(err);
        }

    }
})

export default authUser;