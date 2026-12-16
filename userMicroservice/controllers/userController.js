import { prisma } from "../db/prisma.js"
import expressAsyncHandler from "express-async-handler";
import jwt from 'jsonwebtoken'
import bcrypt from "bcrypt";

const tokenGen = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d"
    });
}

const matchPassword = async (inputPassword, userPassword) => {
    return await bcrypt.compare(inputPassword, userPassword);
}

const userSignup = expressAsyncHandler(async (req, res, next) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        const error = new Error("one or more fields missing");
        error.status = 400;
        // res.status(400).send({ message: "one or more fields missing" })
        return next(error);
    }
    const existingUser = await prisma.user.findUnique({
        where: {
            email: email
        },
        select: { id: true }
    })

    if (existingUser) {
        res.send({ message: "user already exists" });
        return;
    }

    const newUser = await prisma.user.create({
        data: {
            name: name,
            email: email,
            password: password
        }
    })

    if (newUser) {
        res.status(201).json({
            _id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            token: tokenGen(newUser.id)
        })
        return;
    } else {
        const error = new Error("one or more fields missing");
        return next(error);
    }
});

const userLogin = expressAsyncHandler(async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        const error = new Error("one or more fields missing");
        error.status = 400;
        // res.status(400).send({ message: "one or more fields missing" })
        return next(error);
    }

    const existingUser = await prisma.user.findUnique({
        where: {
            email: email
        }
    })
    if (existingUser && await matchPassword(password, existingUser.password)) {
        res.status(201).json({
            _id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            token: tokenGen(existingUser.id)
        })
        return;
    } else {
        const error = new Error("Incorrect Email or Password");
        error.status = 400;
        return next(error);

    }
})

export { userSignup, userLogin };