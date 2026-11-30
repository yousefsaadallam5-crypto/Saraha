
import multer from "multer";
import fs from "node:fs";
import { fileTypeFromBuffer } from "file-type";
import { BadRequestExeption } from "../utils/exceptions.js";

export let fileTypes = {
    image: ["image/jpeg", "image/jpg", "image/png"],
    pdf: ["application/pdf"]
};

export const multerMiddleWare = ({
    types = fileTypes.image,
    maxFileSize = 5,
    fieldName = "file"
} = {}) => {

    const storage = multer.memoryStorage();

    const fileFilter = (req, file, cb) => {
        if (!types.includes(file.mimetype)) {
            return cb(BadRequestExeption("Not allowed file type"));
        }

        return cb(null, true);
    };

    return multer({
        storage,
        fileFilter,
        limits: {
            fileSize: maxFileSize * 1024 * 1024
        }
    }).single(fieldName);
};

export const processFile = ({
    types = fileTypes.image,
    storageFolder = "general"
}) => {
    return async (req, res, next) => {
        try {
            if (!req.file) {
                return next();
            }

            const result = await fileTypeFromBuffer(req.file.buffer);

            if (
                !result ||
                !types.includes(result.mime) ||
                req.file.mimetype !== result.mime
            ) {
                return BadRequestExeption("Not allowed file type");
            }

            const dirPath = `./uploads/${storageFolder}`;
            const fullPath = `${dirPath}/${Date.now()}-${req.file.originalname}`;

            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
            }

            fs.writeFileSync(fullPath, req.file.buffer);
            req.file.path = fullPath;

            next();
        } catch (error) {
            next(error);
        }
    };
};
