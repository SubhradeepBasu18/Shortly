// export interface ApiResponseOptions {
//     success: boolean;
//     message: string;
//     data?: any; 
// }

// export const apiResponse = (
//     res: Response, 
//     statusCode: number, 
//     { success, message, data }: ApiResponseOptions
// ): Response => {
//     return res.status(statusCode).json({
//         success,
//         message,
//         data: data || null, 
//     });
// };


export const apiResponse = (res, statusCode, {success, message, data}) => {
    return res.status(statusCode).json({
        success,
        message,
        data: data || null, 
    });
}