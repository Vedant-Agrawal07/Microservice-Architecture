import "dotenv/config";
import { PrismaClient } from "../prisma/generated/index.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }, // required for Aiven Cloud SSL
});

export const prisma = new PrismaClient({ adapter });