const AppError = require("../utils/AppError");

function notFound(req, res, next) {
  next(new AppError(`მარშრუტი ვერ მოიძებნა: ${req.method} ${req.originalUrl}`, 404));
}

// ერთიანი ფორმატი: { success: false, message, details? }
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let status = err.statusCode || 500;
  let message = err.message || "სერვერის შეცდომა";
  let details = err.details;

  if (err.name === "ValidationError" && err.errors) {
    status = 400;
    details = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }));
    message = details[0].message;
  } else if (err.name === "CastError") {
    status = 400;
    message = "არასწორი იდენტიფიკატორი";
  } else if (err.code === 11000) {
    status = 409;
    message = "ასეთი ელფოსტა უკვე რეგისტრირებულია";
  } else if (err.name === "JsonWebTokenError") {
    status = 401;
    message = "არასწორი ტოკენი, შედით თავიდან";
  } else if (err.name === "TokenExpiredError") {
    status = 401;
    message = "სესიის ვადა გავიდა, შედით თავიდან";
  } else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "არასწორი JSON ფორმატი";
  } else if (!err.isOperational && status === 500) {
    console.error(err);
    message = "სერვერზე მოხდა გაუთვალისწინებელი შეცდომა";
  }

  res.status(status).json({ success: false, message, ...(details ? { details } : {}) });
}

module.exports = { notFound, errorHandler };
