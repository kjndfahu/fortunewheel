import { initApp } from "./app";

const PORT = process.env.PORT || 4000;

const start = async () => {
  const app = await initApp();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

start();