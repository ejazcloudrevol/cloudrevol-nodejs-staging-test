import app from "./app.js";
const port = Number(process.env.PORT || 3001);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Invalid PORT");
}
const server = app.listen(port, "0.0.0.0", () => console.log("Node.js staging service ready"));
server.requestTimeout = 30000;
server.headersTimeout = 15000;
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
