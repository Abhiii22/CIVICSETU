const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Routing service active" });
});

app.listen(5003, () =>
  console.log("Routing Service running on 5003")
);