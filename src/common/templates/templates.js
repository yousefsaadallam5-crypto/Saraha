
export const emailTemplate = ({ title, message, otp }) => {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${title}</title>
        </head>
        <body style="font-family: Arial; text-align: center; padding: 30px;">
            <h2>${title}</h2>
            <p>${message}</p>
            <h1 style="letter-spacing: 8px;">${otp}</h1>
            <p>This code expires in 5 minutes.</p>
        </body>
        </html>
    `;
};
