import {rateLimit} from 'express-rate-limit';

export const apiRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 100, // limit each IP 100 requests per windowMs
    statusCode: 429,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again after 15 minutes.'
    }
})