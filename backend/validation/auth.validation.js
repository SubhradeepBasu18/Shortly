import {z} from 'zod';

export const signupSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string().email(),
    password: z.string().min(6),
})

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
})

export const resetPasswordSchema = z.object({
    email: z.string().email(),
    currentPassword: z.string().min(6),
    newPassword: z.string().min(6),
})

// export type SignupInput = z.infer<typeof signupSchema>;
// export type LoginInput = z.infer<typeof loginSchema>;
// export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;