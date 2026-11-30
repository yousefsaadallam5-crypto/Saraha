import { NotFoundExeption, FilterTypeEnum } from "../../common/index.js";
import { messageRepo, userRepo } from "../../database/repo/index.js";




export const createMessage = async ({ receiverId, content} , attechments , user)=>{
    let receiver = await userRepo.findById({
        id: receiverId
    })
    if(!receiver){
        NotFoundExeption("receiver not found")
    }
    let message = await messageRepo.create({
        data:{
            receiverId,
            ...(content ? {content} :{}),
            ...(user?._id ? {senderId : user._id} :{}),
            ...( attechments.length > 0 ?{attechments : attechments.map((att)=>att.path)} : {})

        }
    })
    return message
}


export const getAllMessage = async (user ,{limit, page} , filterType)=>{
    let filter ={}
    switch (filterType){
        case FilterTypeEnum.SEND:
            filter = {senderId : user._id}
            break

            case FilterTypeEnum.RECIEVE:
            filter = {receiverId : user._id}
            break

            case FilterTypeEnum.ALL:
                {secderId : user._id}
                {receiverId : user._id}
            break
    }
    let message = await messageRepo.pagination({
        filter,
        page,
        limit
    })

    return message
}

export const deleteMessage = async(user,{messageId})=>{
    let message = await messageRepo.findOneAndDelete({
        _id: messageId,
        receiverId: user._id
    })
    if(!message) NotFoundExeption("message not founded")
        return message
}






