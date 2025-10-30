import {createClient} from 'redis';

const client = createClient({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
})

client.on('error', (err) => console.log('Redis Client Error', err));

// client.connect()
//     .then(() => console.log('Connected to Redis'))
//     .catch((err) => console.log('Redis Connection Error', err));

export default client;