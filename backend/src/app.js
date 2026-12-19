const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");
const careerRoutes = require("./routes/careerRoutes");
const planRoutes = require("./routes/planRoutes");
const aiRoutes = require("./routes/aiRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");
const AppError = require("./utils/AppError");

const app = express();

// CORS: მხოლოდ ჩვენი ფრონტის მისამართებიდან (CLIENT_URL, მძიმით გამოყოფილი სია)
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // origin არ აქვს Postman-ს და სერვერიდან სერვერზე მოთხოვნებს
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      callback(new AppError("ეს მისამართი CORS-ით დაშვებული არ არის", 403));
    },
  })
);

app.set("trust proxy", 1); // Render-ის პროქსის უკან rate limit სწორად მუშაობისთვის
app.use(helmet());
app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => res.json({ success: true, message: "Future Careers API მუშაობს" }));
app.get("/api/health", (req, res) => res.json({ success: true, status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/careers", careerRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/ai", aiRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
