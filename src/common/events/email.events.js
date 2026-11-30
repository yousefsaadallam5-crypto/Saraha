import { sentMail } from "../service/mail.service.js";
import { emailTemplate } from "../templates/templates.js";
import { emailEventsEnum } from "../enums/emailEvents.enum.js";
import { EventEmitter } from "node:events";

export const emailEvents = new EventEmitter();

emailEvents.on(emailEventsEnum.SIGNUP, async ({ receivers, otp }) => {
    try {
        await sentMail({
            receivers,
            subject: "Confirm Email",
            html: emailTemplate({
                title: "Confirm Email",
                message: "Use this OTP to confirm your email",
                otp
            })
        });

        console.log("Signup email sent successfully");
    } catch (error) {
        console.error("Signup email error:", error);
    }
});

emailEvents.on(emailEventsEnum.FORGET, async ({ receivers, otp }) => {
    try {
        await sentMail({
            receivers,
            subject: "Forget Password",
            html: emailTemplate({
                title: "Forget Password",
                message: "Reset your password",
                otp
            })
        });
    } catch (error) {
        console.error("Forget password email error:", error);
    }
});