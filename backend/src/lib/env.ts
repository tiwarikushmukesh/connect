import dotenv from "dotenv"

dotenv.config();

export const ENV = {
    PORT : Number(process.env.PORT),
    DB_URL : process.env.MONGODB_URL,
}