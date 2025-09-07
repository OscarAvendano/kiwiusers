const router = require("express").Router();
const ctrl = require("../controllers/userController");

router.get("/", ctrl.list);
router.post("/", ctrl.create);
router.put("/:id/:roleId", ctrl.setRole);
router.get("/:id", ctrl.getById);

module.exports = router;