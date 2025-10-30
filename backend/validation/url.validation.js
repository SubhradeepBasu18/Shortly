import {z} from 'zod';

export const longUrlInput = z.object({
    longUrl: z
            .string()
            .url("Invalid URL")
            .min(10, "URL is too short")
            .max(2000, "URL is too long"),
})

export const shortUrl = z.object({
    shortCode: z
            .string()
            .min(5, "URL code is too short")
            .max(15, "URL code is too long")
            .regex(/^[a-zA-Z0-9_-]+$/, "URL code can only contain letters, numbers, hyphens, and underscores"),
})

