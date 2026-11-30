// // import { model } from "mongoose";


export default (model) => {
    return {
        findOne: async ({ filter, projection, options } = {}) => {
            return await model.findOne(filter, projection, options);
        },

        findById: async ({ id, projection, options } = {}) => {
            return await model.findById(id, projection, options);
        },

        create: async ({ data, options } = {}) => {
            return await model.create(data, options);
        },

        findByIdAndUpdate: async ({ id, update, options } = {}) => {
            return await model.findByIdAndUpdate(
                id,
                update,
                { new: true, ...options }
            );
        }
    };
};

// export default (model) =>{
//     return{
//         findOne : async ({ model, filter, projection, options, populate}) =>{
//         let data = await model.findOne(filter, projection, options)
//         return data
//         },

//         findById : async ({ model, id, projection, options ,populate}) =>{
//         let data = await model.findOne(id, projection, options)
//         return data
//         },

//         findOneAndUpdate : async ({ model, id, update, options, populate}) =>{
//         let data = await model.findOneAndUpdate(id, update, { returnDocument:"after " , ...options}).populate(populate) || undefined
//         return data
//         },

//         findByIdAndUpdate : async ({ model, id, update, options, populate}) =>{
//         let data = await model.findByIdAndUpdate(id, update,  { returnDocument:"after " , ...options}).populate(populate) ||undefined
//         return data
//         },

//         pagination : async ({ model, filter, page, limit, sort= undefined, populate})=>{
//         page = Number ( page) ||1
//         limit = Number (limit) ||10
//         let skip = (page-1)*limit

//         let query = model.find(filter).skip(skip).limit(limit)
//         if (sort){
//             query.sort(sort)
//         }
//         if (populate){
//             query.populate(populate)
//         }
//         return await query.exec()
//         },

//         findOneAndDelete : async ({ model, filter}) =>{
//         let data = await model.findOneAndDelete(filter)
//         return data
//         },

//         findByIdAndDelete : async ({ model, id, options}) =>{
//         let data = await model.findByIdAndDelete(id,)
//         return data
//         },   



//         create : async ({ model, data, options}) =>{
//         return await model.create(data, options)
//         },

//         updateOne : async ({model, filter, updat, options})=>{
//         return await model.updatOne(filter, updat, options)
//         },

//         updateMany : async ({model, filter, updat, options})=>{
//         return await model.updateMany(filter, updat, options)
//         },

//         deleteOne : async ({model, filter})=>{
//         return await model.daleteOne(filter)
//         },

//         dalateMany : async ({model, filter})=>{
//         return await model.dalateMany(filter)
//         },
//     }

// }


// let findOne = async ({ model, filter, projection, options, populate}) =>{
//     let data = await model.findOne(filter, projection, options)
//     return data
// }

// let findById = async ({ model, id, projection, options ,populate}) =>{
//     let data = await model.findOne(id, projection, options)
//     return data
// }

// let findOneAndUpdate = async ({ model, id, update, options, populate}) =>{
//     let data = await model.findOneAndUpdate(id, update, { returnDocument:"after " , ...options}).populate(populate) || undefined
//     return data
// }

// let findByIdAndUpdate = async ({ model, id, update, options, populate}) =>{
//     let data = await model.findByIdAndUpdate(id, update,  { returnDocument:"after " , ...options}).populate(populate) ||undefined
//     return data
// }

// let pagination = async ({ model, filter, page, limit, sort= undefined, populate})=>{
//     page = Number ( page) ||1
//     limit = Number (limit) ||10
//     let skip = (page-1)*limit

//     let query = model.find(filter).skip(skip).limit(limit)
//     if (sort){
//         query.sort(sort)
//     }
//     if (populate){
//         query.populate(populate)
//     }
//     return await query.exec()
// }

// let findOneAndDelete = async ({ model, filter}) =>{
//     let data = await model.findOneAndDelete(filter)
//     return data
// }

// let findByIdAndDelete = async ({ model, id, options}) =>{
//     let data = await model.findByIdAndDelete(id,)
//     return data
// }



// let create = async ({ model, data, options}) =>{
//     return await model.create(data, options)
// }

// let updateOne = async ({model, filter, updat, options})=>{
//     return await model.updatOne(filter, updat, options)
// }

// let updateMany = async ({model, filter, updat, options})=>{
//     return await model.updateMany(filter, updat, options)
// }

// let deleteOne = async ({model, filter})=>{
//     return await model.daleteOne(filter)
// }

// let dalateMany = async ({model, filter})=>{
//     return await model.dalateMany(filter)
// }