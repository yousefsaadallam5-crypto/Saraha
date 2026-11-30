import {file, number, z} from "zod"
import getErrorMessage from "./getErrorMessage.js";
import mongoose from "mongoose";
import { Schema } from "mongoose";


mongoose.Schema.Types.ObjectId

export default { 
    // password :(lang)=> z.string().min(5,{error: (lang== LangEnum.ar ? "كلمة السر قصيرة جدا" : "more than 5")}).max(20),
    password :(lang)=> z.string().min(5,{error:getErrorMessage("shortPassword" , lang)}).max(20),

    id :(lang) => z.string().length(24).refine((data)=> Type.ObjectId.isValid(data)),
    file : (lang)=>z.stringObject({
        fieldname : z.string(),
        originalnaem : z.string(),
        encoding : z.string(),
        mimetype : z.string(),
        size : number(),
        buffer : z.instanceof(Buffer).optional(),
        path : z.string(),
        destination : z.string().optional(),
        filename : z.string().optional(),

    }),
        limit : (lang)=>z.coerce.number().default(10),
        page : (lang)=>z.coerce.number().default(1)
    
}