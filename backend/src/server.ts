import express from "express";
import { PrismaClient } from "@prisma/client";
import config from "./config";
import routes from "./routes";
import cors from "cors";
import path from "path";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();
const prisma = new PrismaClient();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("", routes);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Server is running on http://localhost:${config.port}`);
});

process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit();
});
