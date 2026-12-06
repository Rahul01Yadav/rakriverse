const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");


const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

const leaderboardRoutes = require("./routes/leaderboardRoutes");

app.use("/api/leaderboard", leaderboardRoutes);

app.get("/", (req, res) => {
  res.send(""RAKRIVERSE API is running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();