
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import configService from "./config/config.service.js";
import { dbConnect } from "./database/connection.js";
import { errorHandler } from "./common/middleware/errorHandler.js";
import {
    authController,
    messageController,
    userController
} from "./module/index.js";

if (process.env.NODE_ENV === "production") {
    console.log = () => {};
    console.error = () => {};
}

const app = express();
const port = configService.port;

await dbConnect();

app.use(morgan("dev"));
app.use(express.json());
app.use(helmet());

app.use(cors({
    origin: function (origin, callback) {
        // السماح بالطلبات التي لا تحتوي على Origin مثل بعض طلبات Postman
        if (!origin || configService.ORIGIN.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Origin not allowed by CORS"));
    }
}));

app.use("/auth", authController);
app.use("/user", userController);
app.use("/message", messageController);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "hello world"
    });
});

app.use(errorHandler);

app.listen(port, () => {
    console.info(`server is running on port ${port}`);
});
