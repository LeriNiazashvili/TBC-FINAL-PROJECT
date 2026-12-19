const router = require("express").Router();
const { list, getOne } = require("../controllers/careerController");

router.get("/", list);
router.get("/:slug", getOne);

module.exports = router;
