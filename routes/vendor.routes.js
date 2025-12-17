const router = require("express").Router();

const {
  createVendor,
  updateVendor,
  listVendors,
  deleteVendor,
  favUnfavVendors,
  nearByVendors,
} = require("../controllers/vendor.controller");
const { authMiddleware } = require("../middleware/auth");
const { checkRole } = require("../middleware/role");

router.use(authMiddleware);

router.post("/createVendor", checkRole("ADMIN"), createVendor);
router.patch("/updateVendor", checkRole("ADMIN"), updateVendor);
router.post("/listVendor", listVendors);
router.post("/deleteVendor", checkRole("ADMIN"), deleteVendor);
router.patch("/favUnfavVendor", favUnfavVendors);
router.get("/getNearByVendor", nearByVendors);

module.exports = { router };
