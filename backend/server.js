const express = require("express");
const cors = require("cors");

const app = express();

// ✅ CORS handles OPTIONS automatically
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

const configRoutes = require("./routes/configRoutes");

app.use("/api/config", configRoutes);

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});