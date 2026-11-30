export const userKayBase = ({userId})=>{
    return `user::${userId}`
}


export const userRevokeKey = ({userId, jti}) =>{
    return `${userKayBase({userId})}::revoke::${jti}`
}

 
export const userOtpKey =({userId})=>{
    return `${userKayBase({userId})}::otp`
}

export const userSubjectedOtpKey =({userId, subject})=>{
    return `${userOtpKey({userId})}::${subject}`
}

export const userOtpTrailsKey =({userId, subject})=>{
    return `${userSubjectedOtpKey({userId, subject})}::trails`
}

export const userWrongOtpTrailsKey =({userId, subject})=>{
    return `${userOtpTrailsKey({userId, subject})}::wrong`
}

export const userBlockKey =({userId, subject})=>{
    return `${userSubjectedOtpKey({userId, subject})}::block`
}


