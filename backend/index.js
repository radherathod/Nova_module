require("dotenv").config({ silent: true, quiet: true });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

//test route
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({ message: "This is a protected route", user: req.user });
});

//routes
app.use("/api/auth", require("./routes/auth"));

//mongosose connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Mongodb error : ", err));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
app.listen(PORT, () => console.log(`server running on ${PORT}`));
const JWT_SECRET = process.env.JWT_SECRET;
