const Plan = require("../models/Plan");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

// მხოლოდ ეს ველები შეიძლება მოვიდეს კლიენტისგან (user და სხვა სისტემური ველები არა)
const ALLOWED = ["career", "level", "hoursPerWeek", "summary", "phases", "notes", "status", "aiGenerated"];

function pick(body) {
  return ALLOWED.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key];
    return acc;
  }, {});
}

// CREATE
exports.createPlan = asyncHandler(async (req, res) => {
  const plan = await Plan.create({ ...pick(req.body), user: req.user._id });
  res.status(201).json({ success: true, plan });
});

// READ (სია)
exports.getPlans = asyncHandler(async (req, res) => {
  const filter = { user: req.user._id };
  if (req.query.status) filter.status = req.query.status;

  const plans = await Plan.find(filter).sort({ updatedAt: -1 });
  res.json({ success: true, count: plans.length, plans });
});

// READ (ერთი)
exports.getPlan = asyncHandler(async (req, res) => {
  const plan = await Plan.findOne({ _id: req.params.id, user: req.user._id });
  if (!plan) throw new AppError("გეგმა ვერ მოიძებნა", 404);
  res.json({ success: true, plan });
});

// UPDATE
exports.updatePlan = asyncHandler(async (req, res) => {
  const plan = await Plan.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    pick(req.body),
    { new: true, runValidators: true }
  );
  if (!plan) throw new AppError("გეგმა ვერ მოიძებნა", 404);
  res.json({ success: true, plan });
});

// DELETE
exports.deletePlan = asyncHandler(async (req, res) => {
  const plan = await Plan.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!plan) throw new AppError("გეგმა ვერ მოიძებნა", 404);
  res.json({ success: true, message: "გეგმა წაიშალა" });
});
