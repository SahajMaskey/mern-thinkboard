import {Ratelimit} from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import dotEnv from "dotenv";

dotEnv.config();

// create a rate limiter that only allows 100 requests per min
const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter:Ratelimit.slidingWindow(100, "60 s")
})

export default ratelimit;

