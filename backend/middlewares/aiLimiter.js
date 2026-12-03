import RateLimit from "express-rate-limit";

const aiLimiter = RateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5, // limit each IP to 5 requests per windowMs
    message:
    {message:

    "Too many AI requests from this IP, please try again later."},

    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

export default aiLimiter;