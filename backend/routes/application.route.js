const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth.middleware");
const {
    getStats,
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
} = require("../controllers/application.controller");

router.use(protect);

router.get("/stats", getStats);
router.post("/", createApplication);
router.get("/", getApplications);
router.get("/:id", getApplicationById);
router.put("/:id", updateApplication);
router.patch("/:id", updateApplication);
router.delete("/:id", deleteApplication);

module.exports = router;
