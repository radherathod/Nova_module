require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/user");
async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  const user = await User.create({
    name: "Test User",
    email: "test@example.com",
    password: "hashedpassword", // we’ll hash later in Day-3
  });
  console.log("✅ User Created:", user);
  process.exit();
}
seed();
