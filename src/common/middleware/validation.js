
export const validation = (schema) => {
    return (req, res, next) => {
        const lang = req.headers["access-language"] || 1;

        // If schema is a function, execute it first
        const schemaObject =
            typeof schema === "function" ? schema(lang) : schema;

        const { success, error, data } = schemaObject.safeParse({
            params: req.params,
            body: req.body,
            query: req.query,
            headers: req.headers,
            file : req.file,
            files : req.files
        });

        if (!success) {
            return next(error);
        }

        req.validate = data;
        next();
    };
};





// export const validation = (schema) =>{
//     return (req, res, next ) =>{
//         const lang =req.headers['access-language'] ||1
//         let { success, error, data} = schema.safeParse({
//             params : req.params,
//             body : req.body,
//             qury : req.qury,
//             Headers : req.headers
//         })
//         if (!success){
//         throw error
//         }
//     req.validate = data
//     next()
//     }
// }

