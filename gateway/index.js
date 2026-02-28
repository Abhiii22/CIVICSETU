const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
app.use(cors());

app.use(
  "/auth",
  createProxyMiddleware({
    target: "http://auth-service:5001",
    changeOrigin: true,
  })
);

app.use(
  "/complaints",
  createProxyMiddleware({
    target: "http://complaint-service:5002",
    changeOrigin: true,
  })
);

app.use(
  "/analytics",
  createProxyMiddleware({
    target: "http://analytics-service:5004",
    changeOrigin: true,
  })
);

app.listen(5000, () =>
  console.log("Gateway running on 5000")
);