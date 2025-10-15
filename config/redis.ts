import {createClient} from 'redis'

const client = createClient({
    url:'redis://localhost:6379'
})

client.on("error",(err)=>{console.log("redis connection error",err)})

async function connectRedis() {
    await client.connect();
    console.log("Redis client connected")
    return client;
}

connectRedis();

export { client };