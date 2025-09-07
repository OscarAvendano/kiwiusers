const router = require("express").Router();
const ctrl = require("../controllers/teamController.js");

router.get("/", ctrl.list);
router.post("/", ctrl.create);

module.exports = router;
