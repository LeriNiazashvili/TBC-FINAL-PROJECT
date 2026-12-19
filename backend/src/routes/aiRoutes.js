const router = require("express").Router();
const { body } = require("express-validator");
const { recommend, generatePlan, chat } = require("../controllers/aiController");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { aiLimiter } = require("../middleware/rateLimit");

// Gemini-სთან ყველა მოთხოვნა სერვერის გავლით მიდის; მხოლოდ ავტორიზებული მომხმარებლებისთვის
router.use(protect, aiLimiter);

router.post(
  "/recommend",
  [
    body("interests").isArray({ min: 1, max: 10 }).withMessage("მიუთითეთ მინიმუმ ერთი ინტერესი"),
    body("skills").optional().isArray({ max: 10 }).withMessage("უნარები უნდა იყოს სია"),
    body("about").optional().isString().isLength({ max: 600 }).withMessage("აღწერა ძალიან გრძელია (მაქსიმუმ 600 სიმბოლო)"),
    body("hoursPerWeek").optional().isInt({ min: 1, max: 60 }).withMessage("საათები უნდა იყოს 1-დან 60-მდე"),
  ],
  validate,
  recommend
);

router.post(
  "/plan",
  [
    body("career").trim().isLength({ min: 2, max: 100 }).withMessage("პროფესიის დასახელება უნდა იყოს 2–100 სიმბოლო"),
    body("level").optional().isIn(["beginner", "intermediate"]).withMessage("არასწორი დონე"),
    body("hoursPerWeek").optional().isInt({ min: 1, max: 60 }).withMessage("საათები უნდა იყოს 1-დან 60-მდე"),
  ],
  validate,
  generatePlan
);

router.post(
  "/chat",
  [
    body("message").trim().isLength({ min: 1, max: 1000 }).withMessage("შეტყობინება უნდა იყოს 1–1000 სიმბოლო"),
    body("history").optional().isArray({ max: 20 }).withMessage("ისტორია უნდა იყოს სია"),
    body("topic").optional().isString().isLength({ max: 100 }),
  ],
  validate,
  chat
);

module.exports = router;
