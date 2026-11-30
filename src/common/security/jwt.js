

import jwt from "jsonwebtoken";
import configService from "../../config/config.service.js";
// import { RoleEnum, tokenTypeEnum } from "../enums/index.js";
import { tokenTypeEnum } from "../enums/tokenType.enum.js"
import { RoleEnum } from "../enums/role.enum.js"
// import { createSentinel } from "redis";
import { userRevokeKey } from "../service/cacheKeys.service.js";
import { UnauthorizedExeption } from "../utils/exceptions.js";
import { get } from "../service/cache.service.js"
import crypto from "node:crypto"

export const createToken = ({payload ={}, options ={}, secret =configService.JWT_SECRET}) => {
    return jwt.sign(payload, secret, options)
}

// Get Secret Based on Role
const getRoleSecret = (role) => {
    switch (role) {
        case RoleEnum.admin:return {
                access: configService.JWT_ACCESS_ADMIN_SECRET,
                refresh: configService.JWT_REFRESH_ADMIN_SECRET
            };

        default: return {
                access: configService.JWT_ACCESS_USER_SECRET,
                refresh: configService.JWT_REFRESH_USER_SECRET
            };
    }
};

// Access Token
export const creatTokens = (payload = {},options = {},role = RoleEnum.user) => {
    // let secrets = getRoleSecret(role)
    let jti = crypto.getRandomValues()
    console.log(jti)
    // let accessToken = createToken{}
    const secrets = getRoleSecret(role);
    return createToken({
        payload: { ...payload, role },
        options: {
            ...options, expiresIn: configService.JWT_ACCESS_EXP, jti
        },
        secret: secrets.access
    });
};

// Refresh Token
export const refreshTokens = (payload = {},options = {},role = RoleEnum.user) => {
    const secrets = getRoleSecret(role);
    return createToken({
        payload: { ...payload, role },
        options: {
            ...options, expiresIn: configService.JWT_REFRESH_EXP, jti
        },
        secret: secrets.refresh
    });
};

// Verify Token

// export const verifyToken = ({token,tokenType = tokenTypeEnum.ACCESS}) => {
//     const decoded = jwt.decode(token);
//     if (!decoded || decoded.role === undefined || decoded.role === null) {
//         throw new Error("Invalid token payload");
//     }

//     const secrets = getRoleSecret(decoded.role);

//     const secret = tokenType === tokenTypeEnum.REFRESH
//         ? secrets.refresh
//         : secrets.access;

//     return jwt.verify(token, secret);
// };
export const verifyToken = async({token,tokenType = tokenTypeEnum.ACCESS}) => {
    let { aud, sub, jti} = jwt.decode(token)
    let isRevoked = await get ({ key: userRevokeKey({userId:sub, jti})})
    if (isRevoked) UnauthorizedExeption("This token is reveked")
    return jwt.verify(token, getSecret({tokenType, role: aud[0]}))
}

