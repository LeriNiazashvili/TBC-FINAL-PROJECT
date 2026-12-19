// აუცილებელი გარემოს ცვლადების შემოწმება სერვერის ჩართვისას
function checkEnv() {
  const required = ["MONGODB_URI", "JWT_SECRET"];
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length > 0) {
    throw new Error(`აკლია გარემოს ცვლადები (.env): ${missing.join(", ")}`);
  }
  if (process.env.JWT_SECRET.length < 16) {
    throw new Error("JWT_SECRET ძალიან მოკლეა (მინიმუმ 16 სიმბოლო)");
  }
  if (!process.env.GEMINI_API_KEY) {
    console.warn("გაფრთხილება: GEMINI_API_KEY არ არის მითითებული, AI ფუნქციები არ იმუშავებს");
  }
}

module.exports = { checkEnv };
