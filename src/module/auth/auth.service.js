
import { RESP_TYPES } from "redis";
import { exceptions, myCompare, myHash, creatTokens, refreshTokens, emailEventsEnum } from "../../common/index.js";
import { encryption } from "../../common/security/encryption.js";
import { userModel } from "../../database/model/index.js";
import { OAuth2Client } from 'google-auth-library'
import { sentMail } from "../../common/service/mail.service.js";
// import { email } from "zod";
import { emailEvents } from "../../common/events/email.events.js";
import { ur } from "zod/v4/locales/index.js";
import { BadRequestExeption, ConflictExeption, ForbiddenExeption, NotFoundExeption, TooManyRequests, UnauthorizedExeption } from "../../common/index.js";
import { set, get, exists, ttl, incrBy, delByPrifix } from "../../common/service/cache.service.js";
import { userBlockKey, userOtpKey, userRevokeKey, userSubjectedOtpKey, userWrongOtpTrailsKey } from "../../common/service/cacheKeys.service.js";




const client = new OAuth2Client()




export const signup = async (data) => {
    data = data.body || data;

    let exists = await userModel.findOne({
        email: data.email
    });

    if (exists) {
        return exceptions.ConflictExeption("user already exists");
    }

    data.password = await myHash({
        planText: data.password,
        minor: "a"
    });

    data.phone = await encryption(data.phone);

    let user = await userModel.create(data);

    await createAndSentOtp({
        user,
        subject: emailEventsEnum.SIGNUP
    });

    return user;
};




const createAndSentOtp = async ({ user, subject }) => {
    const userId = user._id.toString();

    const otp = Math.trunc(Math.random() * 10000)
        .toString()
        .padStart(4, "0");

    await set({
        key: userSubjectedOtpKey({ userId, subject }),
        value: otp,
        ttl: 300
    });

    emailEvents.emit(subject, {
        receivers: {
            to: user.email
        },
        otp
    });

    console.log("OTP generated for:", user.email);
};



export const login = async (data) => {
    data = data.body || data;

    const email = data.email.trim().toLowerCase();
    const password = data.password;

    // Find user
    const user = await userModel.findOne({ email });

    if (!user) {
        return NotFoundExeption("user not found");
    }

    // Check email confirmation
    if (!user.confirmEmail) {
        return BadRequestExeption("user not confirmed");
    }

    // Compare password
    const matchPassword = await myCompare({
        planText: password,
        encrypted: user.password
    });

    if (!matchPassword) {
        return UnauthorizedExeption("invalid email or password");
    }

    // Generate tokens
    const accessToken = creatTokens(
        { sub: user._id.toString() },
        {},
        user.role
    );

    const refreshToken = refreshTokens(
        { sub: user._id.toString() },
        {},
        user.role
    );

    return {
        accessToken,
        refreshToken
    };
};




// Rotate Token
export const rotateToken = (user) => {
    let accessToken = creatTokens( { sub: user._id.toString() },{}, user.role);
    return { accessToken};
};

export const loginWithGmail = async (data)=>{
    console.log(data)
    console.log(configService.GOOGLE_CLIENT_ID)
    const ticket = await client.verifyIdToken({ idToken: token, audience: configService.GOOGLE_CLIENT_ID,})
    const payload = ticket.getPayload();
    console.log(payload)
    const userid = payload['sub'];
    console.log(userid)
    return "ok"
}

export const logout = async(payload)=>{
    return await revokeTokens(payload)
}

const revokeTokens = async (payload)=>{
    let {exp, jti, sub}= payload
    let nowInSec = Math.ceil(Date.now() / 1000)
    let ttl = exp - nowInSec
    await set({
        key:userRevokeKey({userId:sub, jti}),
        value:jti,
        ttl
    })
    return {...payload, nowInSec, ttl}
}



export const confirmEmail = async ({ email, otp }) => {
    const user = await userModel.findOne({ email });

    if (!user) {
        return NotFoundExeption("user not found");
    }

    const userId = user._id.toString();
    const subject = emailEventsEnum.SIGNUP;

    await verifyOTP({ userId, subject, otp });

    user.confirmEmail = new Date();
    await user.save();

    await delByPrifix({
        Prifix: userOtpTrailsKey({ userId, subject })
    });

    return {
        message: "Email confirmed successfully"
    };
};




export const resendOpt = async({email, subject})=>{
    let user = await authServise.findOne({filter :{ email, confirmEmail: {$exists:true} }
})
    if(!user) NotFoundExeption("user not found or already confirmed or not confirmed")

    let otpExists = await ttl({key: userSubjectedOtpKey({userId:user._id.toSring(), subject})})
    if (otpExists > 0) ConflictExeption("old otp still valid")
    await createAndSendOtp({user ,subject})
}

export const forgetPassword = async({email}) =>{
    let user = await authService.findOne({filter : {email}})
    if (!user){
        NotFoundExeption("user not found")
    }
    await createAndSentOtp({
        user, 
        subject: emailEventsEnum.FORGET
    })
}

export const verifyForgetPassword = async({email, otp }) =>{
    let user = await authService.findOne({filter : {email}})
    if (!user){
        NotFoundExeption("user not found")
    }
    let userId = user._id.toSring()
    let subject = emailEventsEnum.FORGET
    await verifyOTP({
        userId , 
        subject,
        otp
    })

    await set ({
        key:userSubjectedOtpKey({userId, subject}),
        value: otp,
        ttl: 300

    })

    return user
}

export const resetPassword = async ({email, otp, newPassword}) =>{
    let user= await verifyForgetPassword({email, otp})
    user.password = await myHash({planText: newPassword})
    await user.save()
    await delByPrifix({prefix: userSubjectedOtpKey({userId: user._id.toSring(), subject: emailEventsEnum.FORGET})})
    return {message: "done"}
}


// const verifyOTP = async ({ userId, subject, otp})=>{
//     let blockedUntil =await ttl ({key: userBlockKey({userId, subject})})
//     if (blockedUntil > 0){
//         UnauthorizedExeption(`You can request new OTP , please try again agfter  ${Math.ceil(blockTtl / 60)} minutes `)
//     }

//     let wrongOTPTrails = await get({
//         key: userWrongOtpTrailsKey({userId, subject})
//     })

//     if(wrongOTPTrails >= 5) {
//         await set ({
//             key: userBlockKey({ userId , subject }),
//             valuye: 1,
//             ttl: 900
//         })
//         TooManyRequests("Too many requests try agein after 15 minutes")
//     }


//     if (!user) { return NotFoundExeption("user not found") }
//     const stored = await get({
//         key: userSubjectedOtpKey({
//             userId: user._id.toString(),
//             subject: emailEventsEnum.SIGNUP  
//         })
//     });
//     if (!stored ) { return BadRequestExeption("OTP expired or not found");}
//     if (String(stored) !== String(otp)) {
//         await incrBy({
//             key: userWrongOtpTrailsKey({userId, subject:emailEventsEnum.SIGNUP})
//         })
//         return BadRequestExeption("wrong otp");
//     }
// }


const verifyOTP = async ({ userId, subject, otp }) => {
    // Check if user is blocked
    const blockedTtl = await ttl({
        key: userBlockKey({ userId, subject })
    });

    if (blockedTtl > 0) {
        return TooManyRequests(
            `Please try again after ${Math.ceil(blockedTtl / 60)} minutes`
        );
    }

    // Check wrong OTP attempts
    const wrongOTPTrails = Number(
        await get({
            key: userWrongOtpTrailsKey({ userId, subject })
        }) || 0
    );

    if (wrongOTPTrails >= 5) {
        await set({
            key: userBlockKey({ userId, subject }),
            value: 1,
            ttl: 900
        });

        return TooManyRequests(
            "Too many requests. Try again after 15 minutes"
        );
    }

    // Get stored OTP
    const stored = await get({
        key: userSubjectedOtpKey({ userId, subject })
    });

    if (!stored) {
        return BadRequestExeption("OTP expired or not found");
    }

    // Compare OTP
    if (String(stored) !== String(otp)) {
        await incrBy({
            key: userWrongOtpTrailsKey({ userId, subject })
        });

        return BadRequestExeption("Wrong OTP");
    }

    return true;
};






