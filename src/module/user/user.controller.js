import {Router} from "express"
import * as us  from "./user.service.js"
import {response, RoleEnum, tokenTypeEnum, validation} from "../../common/index.js"
import { userProfileSchema } from "./user.validation.js";
import { messageController } from "../message/message.controller.js";
import { auth,authorization } from "../../common/middleware/index.js"
import { validate } from "zod";
import { multerMiddleWare, processFile, fileTypes } from "../../common/middleware/multer.js";

export const userController = Router()

userController.use("/userId/message", messageController)

userController.get ("/profile",auth(tokenTypeEnum.ACCESS),  async(req, res, next)=>{
    response({
        res, data:req.user, message:"user fedched "
    })
}) 

userController.get ("/admin-profile",auth(tokenTypeEnum.ACCESS),authorization([RoleEnum.admin]),  async(req, res, next)=>{
    response({
        res, data:req.user, message:"user fedched "
    })
})


userController.get(
    "/user-profile/:userId",
    validation(userProfileSchema),
    async (req, res, next) => {
        let user = await us.getUserProfile(req.validate.params.userId);

        response({
            res,
            data: user,
            message: "user fetched"
        });
    }
);

userController.get("/user-profile/:userId", async (req, res, next) => {
    let user = await us.getUserProfile(req.params.userId);

    response({
        res,
        data: user,
        message: "user fetched"
    });
});

userController.patch ("/update-user",auth(tokenTypeEnum.ACCESS), async(req, res, next)=>{
    let user = await us.updateUser(req.user, req.body)
    response({
        res, data:user, message:"user update in"
    })
})

// userController.post ("/image",multerMiddleWare({storageFolder: "users", types: fileTypes.image}).single("image",5),processFile({types: fileTypes.image}),  async(req, res, next)=>{
//     console.log ({
//         file: req.file,
//         files: req.files
//     })
//     response({
//         res, data:req.files, message:"user update in"
//     })
// })



userController.post(
    "/image",
    multerMiddleWare({
        storageFolder: "users",
        types: fileTypes.image,
        fieldName: "image"
    }),
    processFile({
        types: fileTypes.image,
        storageFolder: "users"
    }),
    async (req, res, next) => {
        response({
            res,
            data: req.file,
            message: "user image uploaded successfully"
        });
    }
);

