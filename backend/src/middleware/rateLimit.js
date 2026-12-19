const rateLimit = require("express-rate-limit");

// AI მოთხოვნები ფასიანია/შეზღუდულია, ამიტომ ვზღუდავთ: 20 მოთხოვნა წუთში
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "ძალიან ბევრი AI მოთხოვნა, სცადეთ ერთ წუთში" },
});

// ავტორიზაციის მარშრუტებზე ბრუტფორსისგან დასაცავად
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 50,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "ძალიან ბევრი მცდელობა, სცადეთ მოგვიანებით" },
});

module.exports = { aiLimiter, authLimiter };
