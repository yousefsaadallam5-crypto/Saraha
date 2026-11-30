import { UnauthorizedExeption } from "../utils/exceptions.js";
import {RoleEnum} from "../enums/role.enum.js"


export const authorization =( acceptedRoles =[]) =>{
    return (req, res, next ) => {
        let role = req.user.role
        if(role == RoleEnum.admin) next()
        if(!acceptedRoles.includes(role)){
            UnauthorizedExeption("You are not authorized")
        }
        next()
    }
}