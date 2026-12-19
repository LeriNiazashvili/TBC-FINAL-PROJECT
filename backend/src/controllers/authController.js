const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

function signToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) throw new AppError("ასეთი ელფოსტა უკვე რეგისტრირებულია", 409);

  const user = await User.create({ name, email, password });
  res.status(201).json({ success: true, token: signToken(user._id), user: user.toPublic() });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  // ერთი და იგივე შეტყობინება, რომ არ გამოჩნდეს რომელი ველია არასწორი
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("ელფოსტა ან პაროლი არასწორია", 401);
  }

  res.json({ success: true, token: signToken(user._id), user: user.toPublic() });
});

exports.me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user.toPublic() });
});
