import { eq } from "drizzle-orm";
import { usersTable } from "../models/user.schema.js";
import { urlTable } from "../models/url.schema.js";
import db from "../db/index.js";

// export const getUserByEmail = async (email: string) => {
//     const [user] = await db
//         .select()
//         .from(usersTable)
//         .where(eq(usersTable.email, email));
//     return user;
// };


// export const getUserById = async (id: number) => {
//     const [user] = await db
//         .select()
//         .from(usersTable)
//         .where(eq(usersTable.id, id));
//     return user;
// }

export const getUserByEmail = async (email) => {
    const [user] = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.email, email));
    return user;
};


export const getUserById = async (id) => {
    const [user] = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.id, id));
    return user;
}

export const isAlreadyUsed = async (shortURL) => {
    try {
        const [url] = await db
            .select()
            .from(urlTable)
            .where(eq(urlTable.shortURL, shortURL));
        
            console.log('Checked shortURL:', shortURL, 'Found URL:', url);

        if(!url){
            console.log('Returning false');
            
            return false;
        }

        console.log('Returning true');
        
        return true;
    } catch (error) {
        console.log('Error checking short code usage:', error);
        return null;
    }
}