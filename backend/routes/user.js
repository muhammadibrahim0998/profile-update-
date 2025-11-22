const router = require("express").Router();
const db = require("../config/db");
const {
  getUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const { verifyToken } = require("../middleware/auth");
const upload = require("../middleware/upload");

router.get("/find/:id", verifyToken, (req, res) => getUser(db)(req, res));
router.put("/:id", verifyToken, upload.single("image"), (req, res) =>
  updateUser(db)(req, res)
);
router.delete("/:id", verifyToken, (req, res) => deleteUser(db)(req, res));

module.exports = router;
