const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        companyName: {
            type: String,
            required: true,
            trim: true,
        },
        jobTitle: {
            type: String,
            required: true,
            trim: true,
        },
        location: {
            type: String,
            trim: true,
            default: "",
        },
        jobUrl: {
            type: String,
            trim: true,
            default: "",
        },
        appliedDate: {
            type: Date,
            default: Date.now,
        },
        status: {
            type: String,
            enum: ["applied", "interview", "offer", "rejected"],
            default: "applied",
        },
        notes: {
            type: String,
            trim: true,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Application", applicationSchema);
