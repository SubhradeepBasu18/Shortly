import redisClient from '../redis/config.js';

export const getCachedShortUrl = async(longUrl) => {
    const cachedShortUrl = await redisClient.get(longUrl)
    console.log(cachedShortUrl);
    
    if(!cachedShortUrl) {
        return null;
    }else{
        return cachedShortUrl;
    }
}

export const setCachedShortUrl = async(longUrl, shortUrl) => {
    await redisClient.set(longUrl, shortUrl, 'EX', 3600); // Cache for 1 hour
}