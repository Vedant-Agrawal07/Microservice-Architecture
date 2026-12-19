
import expressAsyncHandler from "express-async-handler";
import { prisma } from "../db/prisma.js";
import jwt from "jsonwebtoken";

const authUser = expressAsyncHandler(async (req, res, next) => {
    try {
        const reqAuth = req.headers.authorization;
        if (reqAuth && reqAuth.startsWith('Bearer')) {
            const token = reqAuth.split(' ')[1];
            const payload = jwt.verify(token, process.env.JWT_SECRET)
            console.log("token is valid and not expired")
            const existingUser = await prisma.user.findUnique({
                where: {
                    id: payload.id
                },
                omit: {
                    password: true
                }
            })
            if (existingUser) {
                req.user = existingUser;
            } else {
                res.status(404).send({
                    error: "User Not Found",
                })
                return;
            }
            next();
        } else {
            const err = new Error("NO TOKEN");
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
            res.status(401).send({
                error: "Invalid Token",
            })
        }

    }
})

export default authUser;