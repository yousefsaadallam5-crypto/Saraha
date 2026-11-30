
import { Router } from "express";
import * as ms from "./message.service.js";

import {
    response,
    tokenTypeEnum,
    validation,
    auth,
    fileTypes,
    multerMiddleWare,
    processFile
} from "../../common/index.js";

import {
    createMessageSchema,
    getMessagesSchema,
    deleteMessagesSchema
} from "./message.validation.js";

import { authLogin } from "../../common/middleware/authentcation.js";

export const messageRouter = Router({
    caseSensitive: true,
    strict: true,
    mergeParams: true
});

let optionalAuth = async (req, res, next) => {
    if (req.headers.authorization) {
        let [prefix, token] = req.headers.authorization.split(" ");

        let { user, payload } = await authLogin(
            prefix,
            token,
            tokenTypeEnum.ACCESS
        );

        req.user = user;
        req.payload = payload;
    }

    next();
};

messageRouter.post(
    "/",
    optionalAuth,
    multerMiddleWare({
        storageFolder: "message",
        types: fileTypes.image
    }),
    processFile({
        storageFolder: "message",
        types: fileTypes.image
    }),
    validation(createMessageSchema),
    async (req, res, next) => {
        let data = await ms.createMessage(
            req.validate.body,
            req.validate.files,
            req.user
        );

        response({
            res,
            message: "Message create",
            data
        });
    }
);

messageRouter.get(
    "/",
    auth({ tokenType: tokenTypeEnum.ACCESS }),
    validation(getMessagesSchema),
    async (req, res, next) => {
        let data = await ms.gitAllMessages(req.user, req.validate.query);

        response({
            res,
            message: "Data fetched",
            data
        });
    }
);

messageRouter.delete(
    "/:messageId",
    auth({ tokenType: tokenTypeEnum.ACCESS }),
    validation(deleteMessagesSchema),
    async (req, res, next) => {
        let data = await ms.deleteMassage(req.user, req.validate.params);

        response({
            res,
            message: "Data delete",
            data
        });
    }
);

export { messageRouter as messageController };









