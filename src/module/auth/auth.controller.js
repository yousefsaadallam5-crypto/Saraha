import {Router} from "express"
import * as authService  from "./auth.service.js"
import {response, tokenTypeEnum, validation,auth} from "../../common/index.js"
import { loginSchema, signupSchema } from "./auth.validation.js";


export const authController = Router()

authController.post ("/signup",validation(signupSchema), async(req, res, next)=>{
    console.log(req.validate)
    let user = await authService.signup(req.validate)
    response({
        res, data:user, status:201, message:"user created"
    })
})

authController.post ("/login",validation(loginSchema) ,async(req, res, next)=>{

    let user = await authService.login(req.validate)
    response({
        res, data:user, message:"user logged in"
    })
})



authController.post("/rotate-token", auth(tokenTypeEnum.REFRESH),(req, res, next) => {
        let tokens = authService.rotateToken(req.user);
        response({
            res, data: tokens, message: "token rotated"
        })
    }
)

authController.post ("/loginWithGmail", (req, res, next) =>{
    let data = as.loginWithGmail(req.body)
    response({
        res, data, message:"login done"
    })
})

authController.use ((req, res, next) =>{
    console.log(req.url)
    next()
})

authController.post ("/logout", auth({tokenType:tokenTypeEnum.ACCESS}, async(req, res, next)=>{
    let data = await as.logout()
    response({
        res,
        data
    })
}))


// authController.post("/confirm-email", async (req, res, next) => {
//     let data = await authService.confirmEmail(req.body);

//     response({
//         res,
//         data,
//         message: "Your email confirmed"
//     });
// });
authController.post("/confirm-email", async (req, res, next) => {
    let data = await authService.confirmEmail(req.body);

    response({
        res,
        data,
        message: "Your email confirmed"
    });
});


authController.post("/resend-otp", async (req, res, next) => {
    let data = await authService.resendOpt(req.body);

    response({
        res,
        data,
        message: "New email send"
    });
});

authController.post("/forget-password", async (req, res, next) => {
    let data = await authService.forgetPassword(req.body);

    response({
        res,
        // data,
        message: "New email send"
    });
});

authController.post("/verify-forget-password-otp", async (req, res, next) => {
    let data = await authService.verifyForgetPassword(req.body);

    response({
        res,
        data,
        message: "done"
    });
});

authController.post("/reset-password", async (req, res, next) => {
    let data = await authService.resetPassword (req.body);

    response({
        res,
        data,
        message: "done"
    });
});

