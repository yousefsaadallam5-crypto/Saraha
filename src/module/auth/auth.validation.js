
import { z } from "zod";
import { GenderEnum, LangEnum, gf } from "../../common/index.js";

export const loginSchema = (lang) => z.object({
    body: z.strictObject({
        email: z.email({
            error: lang == LangEnum.ar
                ? "ايميل غير صالح"
                : "invalid email"
        }),
        password: gf.password(lang)
    })
});

export const signupSchema = (lang) => z.object({
    body: loginSchema(lang).shape.body.safeExtend({
        userName: z.string({ error: "not a string" })
            .min(5, { error: "minimum is 5" }),

        confirmPassword: z.string(),

        phone: z.e164({
    pattern: /^\+201[0125]\d{8}$/
}),

        gender: z.int(GenderEnum)
    }).superRefine(({ password, confirmPassword, userName, email }, ctx) => {

        // Check password confirmation
        if (password !== confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "Confirm password doesn't match password"
            });
        }

        // Check username
        if (!userName.includes(" ")) {
            ctx.addIssue({
                code: "custom",
                path: ["userName"],
                message: "Username must include a space"
            });
        }

        // Check email
        if (!email.endsWith("@gmail.com")) {
            ctx.addIssue({
                code: "custom",
                path: ["email"],
                message: "Email must end with @gmail.com"
            });
        }
    })
});
