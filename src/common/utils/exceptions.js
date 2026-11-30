const mainException = ({
    message = "Internal server error", cause=500
}) =>{
    throw new Error (message, {cause})
}

export const NotFoundExeption = (message) =>{
    mainException({
        message, cause: 404
    })
}

export const UnauthorizedExeption = (message) =>{
    mainException({
        message: message ?? "Unauthorized", cause: 401
    })
}

export const ConflictExeption = (message) =>{
    mainException({
        message, cause: 409
    })
}

export const ForbiddenExeption = (message) =>{
    mainException({
        message, cause: 403
    })
}

export const BadRequestExeption = (message) =>{
    mainException({
        message, cause: 400
    })
}

export const TooManyRequests = (message) =>{
    mainException({
        message: message|| "Too many requests", cause: 429
    })
}

