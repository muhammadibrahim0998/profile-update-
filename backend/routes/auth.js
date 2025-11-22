const router = require("express").Router();
const db = require("../config/db");
const { register, login } = require("../controllers/authController");
const upload = require("../middleware/upload");

router.post("/register", upload.single("image"), (req, res) =>
  register(db)(req, res)
);
router.post("/login", (req, res) => login(db)(req, res));

module.exports = router;
