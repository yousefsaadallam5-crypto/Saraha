import { createTransport} from "nodemailer"
import configService from "../../config/config.service.js";

export const transporter = createTransport({
    service:"gmail",
    auth: {
        user: configService.EMAIL_USER,
        pass: configService.EMAIL_PASS,
    },
})

try{
    await transporter.verify()
    console.log("Service is ready to take our message")

}catch(err){
    console.error("Valification failed: ", err)
}


export const sentMail=async({
    receivers,
    subject,
    html
})=>{
    try{
    let info = await transporter.sendMail({
    from: `saraha-1<${configService.EMAIL_USER}`,
    ...receivers,
    // to: "goesaadallam@gmail.com",
    subject,
    html

}) 
console.log(info)
}catch(e){
    console.error(e)
}
}


