
import { sentMail } from "../service/mail.service.js";
import { emailTemplate } from "../templates/templates.js";
import { emailEventsEnum } from "../enums/index.js";
import { EventEmitter } from "node:events";

export const emailEvents = new EventEmitter();

emailEvents.on(emailEventsEnum.SIGNUP, async ({ receivers, otp }) => {
    try {
        await sentMail({
            ...receivers,
            subject: "Confirm Email",
            html: emailTemplate({
                title: "Confirm Email",
                message: "Confirm your email",
                otp
            })
        });
    } catch (error) {
        console.log(error);
    }
});
