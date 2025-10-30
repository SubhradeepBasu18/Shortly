import crypto from "crypto"
import { longUrlInput, shortUrl } from "../validation/url.validation.js"
import {errorResponse} from "../utils/errorResponse.js"
import { isAlreadyUsed } from "../utils/helper.js"
import db from "../db/index.js"
import { urlTable } from "../models/url.schema.js"
import { apiResponse } from "../utils/apiResponse.js"
import { eq } from "drizzle-orm"
import { getCachedShortUrl, setCachedShortUrl } from "../utils/cache.js"

const generateShortUrl = async (req, res) => {
    try {
        
        const validatedData = await longUrlInput.safeParseAsync(req.body);
        if(!validatedData.success){
            return errorResponse(res, 400, {message: "Invalid URL input"});
        }

        const { longUrl } = validatedData.data;
        // console.log('LongURL: ', longUrl);

        // Look if the long URL already has a short URL
        // First check in cache
        const cachedShortUrl = await getCachedShortUrl(longUrl);
        if(cachedShortUrl){
            const shortUrlFull = `${req.protocol}://short.ly/${cachedShortUrl}`;
            return apiResponse(
                res,
                200,
                {
                    success: true,
                    message: "Short URL retrieved from cache",
                    data: { shortUrl: { shortURL: cachedShortUrl }, fullShortUrl: shortUrlFull },
                }
            )
        }
        // Then check in DB
        const [existingUrl] = await db
            .select()
            .from(urlTable)
            .where(eq(urlTable.originalURL, longUrl))
            .limit(1);

        if(existingUrl){
            // Store in cache before returning
            await setCachedShortUrl(longUrl, existingUrl.shortURL);
            const shortUrlFull = `${req.protocol}://short.ly/${existingUrl.shortURL}`;
            return apiResponse(
                res,
                200,
                {
                    success: true,
                    message: "Short URL retrieved successfully",
                    data: { shortUrl: existingUrl, fullShortUrl: shortUrlFull },
                }
            )
        }

        // Logic to generate short URL goes here
        const hash = crypto.createHash('sha256').update(longUrl).digest('hex')
        let shortCode = hash.slice(0, 6);

        // console.log('SHortCode: ', shortCode);
        

        do{
            const randomSuffix = Math.random().toString(36).substring(2, 8);  // Random 6 characters
            shortCode = hash.substring(0, 6) + randomSuffix;
        }while(await isAlreadyUsed(shortCode) === true);

        const [shortUrl] =  await db
            .insert(urlTable)
            .values({
                originalURL: longUrl,
                shortURL: shortCode,
                userId: req.user.id
            })
            .returning({ id: urlTable.id, shortURL: urlTable.shortURL });

        // console.log('Short URL: ', shortUrl);
        const shortUrlFull = `${req.protocol}://short.ly/${shortUrl.shortURL}`;
        // console.log('Full Short URL: ', shortUrlFull);
        
        

        return apiResponse(
            res,
            201,
            { 
                success: true,
                message: "Short URL generated successfully",
                data: {shortUrl, fullShortUrl: shortUrlFull},
            }
        )

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Server Error';
        console.log(error);
        
        return errorResponse(res, 500, {message: errorMessage});
    }
}

const redirectToOriginalUrl = async (req, res) => {
    try {
        
        const validatedData = await shortUrl.safeParseAsync(req.params);
        console.log(validatedData);
        

        if(!validatedData.success){
            return errorResponse(res, 400, {message: "Invalid URL code"});
        }

        const { shortCode } = validatedData.data;

        const [urlEntry] = await db
            .select()
            .from(urlTable)
            .where(eq(urlTable.shortURL, shortCode))
            .limit(1);
        
        if(!urlEntry){
            return errorResponse(res, 404, {message: "Short URL not found"});
        }

        return res.redirect(302, urlEntry.originalURL);

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Server Error';
        console.log(error);
        
        return errorResponse(res, 500, {message: errorMessage});
    }
}

export { generateShortUrl, redirectToOriginalUrl };