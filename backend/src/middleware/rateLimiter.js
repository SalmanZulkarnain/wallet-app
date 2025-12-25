import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    // in a real-world, we'd like to put the userId or ipAdress to limit per user as key. Not one application.
    const { success } = await ratelimit.limit("my-rate-limit");

    if (!success)
      return res
        .status(429)
        .json({ message: "Too many requests. Please try again later." });

    next();
  } catch (error) {
    console.log("Rate limit error: ", error);
    next(error);
  }
};

export default rateLimiter;
