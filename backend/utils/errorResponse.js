
// interface ErrorResponse {
//     message: string;
// }

// export const errorResponse = (
//     res: Response,
//     statusCode: number, 
//     { message }: ErrorResponse
// ) => {
//     return res.status(statusCode).json({
//         success: false,
//         error: message || "Something went wrong",
//     });
// }

export const errorResponse = (res, statusCode, {message}) => {
    return res.status(statusCode).json({
        success: false,
        error: message || "Something went wrong",
    });
}