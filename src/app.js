import express from "express";
import helloRoute from "./routes/helloRouter.js";

const app = express();
app.disable("x-powered-by");
app.disable("trust proxy");
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Cache-Control": "no-store"
  });
  next();
});
app.use(express.json({ limit: "16kb" }));
app.get("/", (req, res) => res.status(200).json({ status: "ok", service: "CloudRevol Node.js staging" }));
app.use("/hello", helloRoute);
app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  res.status(error.status === 400 ? 400 : error.status === 413 ? 413 : 500).json({ error: "Request failed" });
});
export default app;
