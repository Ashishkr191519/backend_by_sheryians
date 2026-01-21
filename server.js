const express = require("express");
const app = express();

app.get("/api/hello", (req, res) => {
  console.log("👉 Request reached NODE backend");
  res.json({ message: "Hello from Node backend" });
});

app.listen(3000, () => {
  console.log("🚀 Node running on port 3000");
});