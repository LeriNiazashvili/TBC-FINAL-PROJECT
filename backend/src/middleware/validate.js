const { validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

// express-validator-ის წესების შედეგს ამოწმებს და ერთიან შეცდომად აბრუნებს
module.exports = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const details = result.array().map((e) => ({ field: e.path, message: e.msg }));
  next(new AppError(details[0].message, 400, details));
};
