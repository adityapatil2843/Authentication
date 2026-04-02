// index.js
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import router from "./src/routes/user.router.js";
import authRouter from "./src/routes/auth.routes.js";
import connectToDB from "./src/db/index.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

// CORS - allow your frontend origin and allow cookies
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

// Health-check (keep early)
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running 🚀",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use("/api/auth", authRouter); // advanced auth endpoints
app.use("/api/user", router); // user profile / simple auth endpoints

const PORT = 3009// process.env.PORT || 2000;

// Connect to DB first, then start server
async function start() {
  try {
    await connectToDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();