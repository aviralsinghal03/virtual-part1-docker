import express from "express"
import dotenv from "dotenv"
import { createClient } from "redis"

dotenv.config()

const app = express()
app.use(express.json())
const PORT = process.env.PORT
const REDIS_URL = process.env.REDIS_URL || "redis://redis:6379"

const redis = createClient({ url: REDIS_URL })
redis.on("error", (err) => console.error("Redis error:", err))

app.get("/", (req, res) => {
    res.send("Welcome to basic node app")
})

app.get("/health", async (_req, res) => {
    const redisOk = redis.isReady
    res.status(redisOk ? 200 : 503).json({
        ok: redisOk,
        redis: redisOk ? "connected" : "disconnected",
    })
})

await redis.connect()

app.listen(PORT, () => {
    console.log(`server started at ${PORT}`)
})
