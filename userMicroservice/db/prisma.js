import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "../prisma/generated/index.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }, // required for Aiven Cloud SSL
});

export const prisma = new PrismaClient({ adapter }).$extends({
    query: {
        user: {
            async create({ args, query }) {
                if (args.data.password) {
                    args.data.password = await bcrypt.hash(args.data.password, 10);
                }
                return query(args);
            },
        },
    },
});