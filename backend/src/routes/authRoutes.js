const express = require("express");
// const { protect } = require("../middleware/authMiddleware");

const {
    registerUser,
    loginUser,
    getMe,
    adminOnly,
} = require("../controllers/authController");

const { authorize } = require("../middleware/roleMiddleware");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);

router.get(
  "/admin",
  protect,
  authorize("admin"),
  adminOnly
);

module.exports = router;