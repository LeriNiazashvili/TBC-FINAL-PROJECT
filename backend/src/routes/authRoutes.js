const router = require("express").Router();
const { body } = require("express-validator");
const { register, login, me } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { authLimiter } = require("../middleware/rateLimit");

const emailRule = body("email").trim().isEmail().withMessage("ელფოსტის ფორმატი არასწორია").normalizeEmail({ gmail_remove_dots: false });

router.post(
  "/register",
  authLimiter,
  [
    body("name").trim().isLength({ min: 2, max: 50 }).withMessage("სახელი უნდა იყოს 2–50 სიმბოლო"),
    emailRule,
    body("password")
      .isLength({ min: 8, max: 72 }).withMessage("პაროლი უნდა იყოს მინიმუმ 8 სიმბოლო")
      .matches(/[A-Za-z]/).withMessage("პაროლი უნდა შეიცავდეს ასოს")
      .matches(/\d/).withMessage("პაროლი უნდა შეიცავდეს ციფრს"),
  ],
  validate,
  register
);

router.post(
  "/login",
  authLimiter,
  [emailRule, body("password").notEmpty().withMessage("პაროლი აუცილებელია")],
  validate,
  login
);

router.get("/me", protect, me);

module.exports = router;
