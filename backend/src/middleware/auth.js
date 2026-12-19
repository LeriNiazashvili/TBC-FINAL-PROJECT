const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

// იცავს მარშრუტს: მხოლოდ სწორი JWT ტოკენის მქონე მომხმარებელი გაივლის
const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new AppError("გთხოვთ, ჯერ შეხვიდეთ სისტემაში", 401);
  }

  const payload = jwt.verify(token, process.env.JWT_SECRET); // შეცდომას errorHandler დაამუშავებს
  const user = await User.findById(payload.id);
  if (!user) {
    throw new AppError("მომხმარებელი ვერ მოიძებნა, შედით თავიდან", 401);
  }

  req.user = user;
  next();
});

module.exports = { protect };
