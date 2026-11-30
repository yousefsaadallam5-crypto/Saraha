
import { z } from "zod";
import { FilterTypeEnum, gf } from "../../common/index.js";

export const createMessageSchema = (lang) =>
    z.object({
        body: z.strictObject({
            receiverId: gf.id(lang),
            senderId: gf.id(lang).optional(),
            content: z.string().max(5000).optional()
        }),
        files: z.array(gf.file(lang)).default([])
    }).superRefine(({ body, files }, ctx) => {

        if (!files.length && !body.content?.trim()) {
            ctx.addIssue({
                message: "Message can't be empty",
                code: "custom",
                path: ["body", "content"]
            });
        }

        if (body.content?.trim() && body.content.trim().length < 5) {
            ctx.addIssue({
                message: "Message must contain at least 5 characters",
                code: "custom",
                path: ["body", "content"]
            });
        }
    });

export const getMessagesSchema = (lang) =>
    z.object({
        query: z.strictObject({
            limit: gf.limit(lang),
            page: gf.page(lang),
            type: z.enum(FilterTypeEnum).default(FilterTypeEnum.ALL)
        })
    });

export const deleteMessagesSchema = (lang) =>
    z.object({
        params: z.strictObject({
            messageId: gf.id(lang)
        })
    });
