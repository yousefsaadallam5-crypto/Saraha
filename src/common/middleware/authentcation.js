
import ur from "../../database/repo/user.repo.js";
import { verifyToken } from "../security/jwt.js";
import { BadRequestExeption, exceptions, myCompare, NotFoundExeption, tokenTypeEnum, UnauthorizedExeption } from "../index.js";


export const auth =({tokenType = tokenTypeEnum.ACCESS}) =>{
    return async (req, res, next) =>{
        if(!req?.headers?.authorization) UnauthorizedExeption("not allowed")
            let [prefix, token] = req.headers.authorization.splid(" ")
        if (!token) {
            exceptions.BadRequestExeption("token not provided")
        }
        let {user, payload}= await authLogin(prefix, token, tokenType)
        req.user=user
        req.payload=payload
        next()
    }
}

export const authLogin = async(prefix ,token, tokenType) =>{
    switch (prefix){
        case authEnum.basic:
            let data = Buffer.from(token,"base64").toString()   
            console.log ({data})
            let [email, password]= data.split(":")
            let user = await ur.findOne({filter:{email}})

            if (!user) NotFoundExeption("user not found") 
            
            let correctPassword = await myCompare({palinText: password, encrypted:user.password})

            if (!correctPassword) NotFoundExeption("user not found")
            return {user}
            break

            case authEnum.Bearer:
                let payload = await verifyToken({
                    token,
                    tokenType
                })
                let userExists= await ur.findById({id:payload.sub})
                if(!userExists) NotFoundExeption("user not exists")


                return {user:userExists , payload}
                break

                default:
                BadRequestExeption("Invalid auth method")
                break
    }
}







// import { BadRequestExeption, NotFoundExcaption } from "../utils/exceptions.js"

// export const auth = (tokenType = tokenTypeEnum.ACCESS) => {
//     return async (req, res, next) => {
//         try {
//             if(!req?.headers?.authorization) UnauthorizedExeption("not allowed")
//             let token = req.headers.authorization;
//             if (!token) {return exceptions.BadRequestExeption("token not provided"); }
//             token = token.startsWith("Bearer ")
//                 ? token.split(" ")[1]
//                 : token;
//             // Verify Token
//             const decoded = verifyToken({ token, tokenType });
//             // Get User ID from Token
//             req.user = await ur.findById({ id: decoded.sub});
//             if (!req.user) { return exceptions.NotFoundExeption("user not found");}
//             next();

//         } catch (error) {
//             next(error);
//         }
//     };
// };
