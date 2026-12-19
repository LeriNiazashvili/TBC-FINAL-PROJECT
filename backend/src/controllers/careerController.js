const careers = require("../data/careers");
const AppError = require("../utils/AppError");

exports.list = (req, res) => {
  const { category, q } = req.query;
  let result = careers;

  if (category) result = result.filter((c) => c.category === category);
  if (q) {
    const needle = String(q).toLowerCase();
    result = result.filter((c) => (c.title + " " + c.summary).toLowerCase().includes(needle));
  }

  const categories = [...new Set(careers.map((c) => c.category))];
  res.json({ success: true, count: result.length, categories, careers: result });
};

exports.getOne = (req, res, next) => {
  const career = careers.find((c) => c.slug === req.params.slug);
  if (!career) return next(new AppError("პროფესია ვერ მოიძებნა", 404));
  res.json({ success: true, career });
};
