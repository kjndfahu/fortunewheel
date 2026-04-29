import session from "express-session";
import { RedisStore } from "connect-redis";
import { redisClient } from "./redis";

export const setupSession = async () => {
  await redisClient.connect();

  const redisStore = new RedisStore({
    client: redisClient,
    prefix: "sess:",
  });

  return session({
    store: redisStore,
    name: "fortune-session",
    secret: "super-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 1000 * 60 * 60,
    },
  });
};