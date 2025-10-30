import { loginSchema, signupSchema } from '../validation/auth.validation.js';
import {db} from '../db/index.js'
import { eq } from 'drizzle-orm';
import { usersTable } from '../models/user.schema.js';
import { errorResponse } from '../utils/errorResponse.js';
import { apiResponse } from '../utils/apiResponse.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'
import { getUserByEmail } from '../utils/helper.js';

export const signUp = async(req, res) => {
    try {
        // Signup data validation
        const validatedData = await signupSchema.safeParseAsync(req.body);
        
        if(!validatedData.success){
            return errorResponse(res, 400, {message: 'Invalid signup data'});
        }
        
        const { firstName, lastName, email, password } = validatedData.data;
        
        //query the db to check if user already exists by email
        const [exisitingUser] = await db
                .select()
                .from(usersTable)
                .where(eq(usersTable.email, email));

        if(exisitingUser){
            return errorResponse(res, 400, {message: 'User already exists with this email'});
        }

        //hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //create new user
        const newUser = await db
            .insert(usersTable)
            .values({
                firstName,
                lastName,
                email,
                password: hashedPassword
            })
            .returning();

        return apiResponse(
            res,
            201,
            {
                success: true,
                message: 'User registered successfully',
                data: newUser[0]
            },
        )

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Server Error';
        return errorResponse(res, 500, {message: errorMessage});
    }
}

export const logIn = async(req, res) => {
    try {

        const validatedData = await loginSchema.safeParseAsync(req.body);
        if(!validatedData.success){
            return errorResponse(res, 400, {message: 'Invalid login data'});
        }

        const { email, password } = validatedData.data;
        console.log('Email: ', email);
        console.log('Password: ', password);

        //check if user exists
        const existingUser = await getUserByEmail(email);
        console.log(existingUser);
        

        if(!existingUser){
            return errorResponse(res, 400, {message: 'Invalid email or password'});
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password)
        if(!isPasswordValid){
            return errorResponse(res, 400, {message: 'Invalid password'});
        }

        //Generate and send Access token as cookies
        const token = jwt.sign({
            id: existingUser.id,
            email: existingUser.email
        }, process.env.JWT_SECRET , {expiresIn: '1h'});

        const options = {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
        }

        return res
            .status(200)
            .cookie('token', token, options)
            .json({
                success: true,
                message: 'Logged in successfully',
            });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Server Error';
        return errorResponse(res, 500, {message: errorMessage});
    }
}

export const logOut = async(req, res) => {

    try {
        
        const options = {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
        }

        res.clearCookie('token', options)

        return apiResponse(
            res,
            200,
            {
                success: true,
                message: 'Logged out successfully',
            }
        )

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Server Error';
        return errorResponse(res, 500, {message: errorMessage});
    }
} 

