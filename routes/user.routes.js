const router = require("express").Router();
const {
  userList,
  editProfile,
  deleteUser,
} = require("../controllers/user.controller");
const { authMiddleware } = require("../middleware/auth");
const { checkRole } = require("../middleware/role");

router.use(authMiddleware);

router.post("/getUserList", userList);
router.patch("/editProfile", editProfile);
router.patch("/deleteUser", checkRole("ADMIN"), deleteUser);

module.exports = { router };
