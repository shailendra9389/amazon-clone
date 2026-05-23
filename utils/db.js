import prisma from "./prisma";

async function connectDb() {
    console.log("Using PostgreSQL with Prisma");
    return prisma;
}

async function disconnectDb() {
    if (process.env.NODE_ENV === "production") {
        await prisma.$disconnect();
    } else {
        console.log("Not disconnecting in development");
    }
}

const db = { connectDb, disconnectDb, prisma };
export default db;