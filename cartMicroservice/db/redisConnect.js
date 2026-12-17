import { createClient } from "redis";

const client = createClient();
client.on('error', (err) => {
    console.log("REDIIS CLIENT ERROR")
})
client.on('connect', () => {
    console.log("REDIS CLIENT CONNECTED");
})

await client.connect();

export default client;