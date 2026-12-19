const router = require("express").Router();
const { body, param } = require("express-validator");
const { createPlan, getPlans, getPlan, updatePlan, deletePlan } = require("../controllers/planController");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");

// ყველა მარშრუტი დაცულია (მხოლოდ ავტორიზებული მომხმარებლისთვის)
router.use(protect);

const idRule = param("id").isMongoId().withMessage("არასწორი გეგმის იდენტიფიკატორი");

const fieldRules = (required) => {
  const career = body("career").trim().isLength({ min: 2, max: 100 }).withMessage("პროფესიის დასახელება უნდა იყოს 2–100 სიმბოლო");
  return [
    required ? career : career.optional(),
    body("level").optional().isIn(["beginner", "intermediate"]).withMessage("დონე უნდა იყოს beginner ან intermediate"),
    body("hoursPerWeek").optional().isInt({ min: 1, max: 60 }).withMessage("საათები უნდა იყოს 1-დან 60-მდე").toInt(),
    body("status").optional().isIn(["planned", "in-progress", "completed"]).withMessage("არასწორი სტატუსი"),
    body("summary").optional().isString().isLength({ max: 1000 }).withMessage("აღწერა ძალიან გრძელია"),
    body("notes").optional().isString().isLength({ max: 2000 }).withMessage("შენიშვნა ძალიან გრძელია"),
    body("phases").optional().isArray({ max: 10 }).withMessage("ეტაპები უნდა იყოს სია (მაქსიმუმ 10)"),
  ];
};

router.route("/").get(getPlans).post(fieldRules(true), validate, createPlan);

router
  .route("/:id")
  .get(idRule, validate, getPlan)
  .put(idRule, fieldRules(false), validate, updatePlan)
  .delete(idRule, validate, deletePlan);

module.exports = router;
