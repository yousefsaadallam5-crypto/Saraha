
import { hash, compare, genSalt } from "bcrypt";
import configService from "../../config/config.service.js";
import { HashEnum } from "../index.js";
import argon2 from "argon2";


export const myHash = async ({ planText, minor = "b", lib = HashEnum.bcrypt }) => {
    console.log("PLAN TEXT:", planText);
    console.log("SALT CONFIG:", configService.SALT);
    console.log("LIB:", lib);

    const salt = await genSalt(Number(configService.SALT));

    console.log("GENERATED SALT:", salt);

    return await hash(planText, salt);
};


export const myCompare = async ({
    planText,
    encrypted,
    lib = HashEnum.bcrypt
}) => {
    switch (lib) {
        case HashEnum.bcrypt:
            return await compare(planText, encrypted);

        case HashEnum.argon:
            return await argon2.verify(encrypted, planText);

        default:
            throw new Error("Invalid hashing library");
    }
};
