import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import routes from "./routes";
import { errorHandler } from "./common/middlewares/error.middleware";
import { setupSession } from "./config/session";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

app.use(express.json());

export const initApp = async () => {
  const sessionMiddleware = await setupSession();

  app.use(sessionMiddleware);

  app.use("/api", routes);
  app.use(errorHandler);

  return app;
};

export default app;