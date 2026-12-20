const mongoose = require("mongoose");
const Application = require("../models/application.model");

const VALID_STATUSES = ["applied", "interview", "offer", "rejected"];
const ALLOWED_UPDATE_FIELDS = [
    "companyName",
    "jobTitle",
    "location",
    "jobUrl",
    "appliedDate",
    "status",
    "notes",
];

function isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id);
}

async function findOwnedApplication(id, userId, res) {
    if (!isValidObjectId(id)) {
        res.status(400).json({ message: "Invalid application id" });
        return null;
    }

    const app = await Application.findById(id);
    if (!app) {
        res.status(404).json({ message: "Application not found" });
        return null;
    }

    if (app.user.toString() !== userId) {
        res.status(403).json({ message: "Forbidden" });
        return null;
    }

    return app;
}

async function getStats(req, res, next) {
    try {
        const rows = await Application.aggregate([
            { $match: { user: new mongoose.Types.ObjectId(req.user.id) } },
            { $group: { _id: "$status", count: { $sum: 1 } } },
        ]);

        const stats = { total: 0, applied: 0, interview: 0, offer: 0, rejected: 0 };
        for (const row of rows) {
            if (VALID_STATUSES.includes(row._id)) {
                stats[row._id] = row.count;
                stats.total += row.count;
            }
        }

        return res.status(200).json(stats);
    } catch (error) {
        return next(error);
    }
}

async function createApplication(req, res, next) {
    try {
        const { companyName, jobTitle, location, jobUrl, appliedDate, status, notes } = req.body;

        if (!companyName?.trim() || !jobTitle?.trim()) {
            return res.status(400).json({ message: "companyName and jobTitle are required" });
        }

        if (status !== undefined && !VALID_STATUSES.includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const application = await Application.create({
            user: req.user.id,
            companyName,
            jobTitle,
            location,
            jobUrl,
            appliedDate,
            status,
            notes,
        });

        return res.status(201).json({ application });
    } catch (error) {
        return next(error);
    }
}

async function getApplications(req, res, next) {
    try {
        const filter = { user: req.user.id };

        if (req.query.status && VALID_STATUSES.includes(req.query.status)) {
            filter.status = req.query.status;
        }

        if (req.query.search?.trim()) {
            const escaped = req.query.search
                .trim()
                .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const regex = new RegExp(escaped, "i");
            filter.$or = [{ companyName: regex }, { jobTitle: regex }, { location: regex }];
        }

        const applications = await Application.find(filter).sort({ createdAt: -1 });
        return res.status(200).json({ applications });
    } catch (error) {
        return next(error);
    }
}

async function getApplicationById(req, res, next) {
    try {
        const app = await findOwnedApplication(req.params.id, req.user.id, res);
        if (!app) return;

        return res.status(200).json({ application: app });
    } catch (error) {
        return next(error);
    }
}

async function updateApplication(req, res, next) {
    try {
        const app = await findOwnedApplication(req.params.id, req.user.id, res);
        if (!app) return;

        if (req.body.status !== undefined && !VALID_STATUSES.includes(req.body.status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const updates = {};
        for (const field of ALLOWED_UPDATE_FIELDS) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const application = await Application.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true,
        });

        return res.status(200).json({ application });
    } catch (error) {
        return next(error);
    }
}

async function deleteApplication(req, res, next) {
    try {
        const app = await findOwnedApplication(req.params.id, req.user.id, res);
        if (!app) return;

        await Application.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Application deleted" });
    } catch (error) {
        return next(error);
    }
}

module.exports = {
    getStats,
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
};
