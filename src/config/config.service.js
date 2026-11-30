
import { config } from "dotenv"
import { resolve, dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { processSchema } from "zod/v4/core";

const currentDir = dirname(fileURLToPath(import.meta.url))

const envFilePath = resolve(
    currentDir,
    "../",
    `.env.${process.env.NODE_ENV}`
)

config({
    path: envFilePath
})

const configService = {
    port: Number(process.env.PORT) || 3000,
    DB_URI : process.env.DB_URI,
    SALT: Number(process.env.SALT),
    ENC_KEY: process.env.ENC_KEY,
    ENC_IV_LENGTH: 16,
    ENC_ALGO: process.env.ENC_ALGO,
    JWT_ACCESS_ADMIN_SECRET:process.env.JWT_ACCESS_ADMIN_SECRET,
    JWT_REFRESH_ADMIN_SECRET:process.env.JWT_REFRESH_ADMIN_SECRET,
    JWT_ACCESS_USER_SECRET:process.env.JWT_ACCESS_USER_SECRET,
    JWT_REFRESH_USER_SECRET:process.env.JWT_REFRESH_USER_SECRET,
    JWT_ACCESS_EXP:Number(process.env.JWT_ACCESS_EXP),
    JWT_REFRESH_EXP:process.env.JWT_REFRESH_EXP,
    GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID.split(","),
    REDIS_URI:process.env.REDIS_URI,
    EMAIL_USER:process.env.EMAIL_USER,
    EMAIL_PASS:process.env.EMAIL_PASS,
    ORIGIN:process.env.ORIGIN.split(",")

}

export default configService
