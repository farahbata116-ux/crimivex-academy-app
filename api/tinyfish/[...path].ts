import express from "express";
import { tinyfishRouter } from "../../tinyfish";

const app = express();
app.use(express.json({ limit: "64kb" }));
app.use("/", tinyfishRouter);

export default app;
