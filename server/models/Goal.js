const mongoose = require("mongoose")

const goalSchema = new mongoose.Schema({

    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    thrustArea: {
        type: String,
        required: true
    },

    uom: {
        type: String,
        required: true
    },

    target: {
        type: Number,
        required: true
    },

    achievement: {
        type: Number,
        default: 0
    },

    weightage: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        default: "Not Started"
    },

    approved: {
        type: Boolean,
        default: false
    },

    locked: {
        type: Boolean,
        default: false
    },

    managerComment: {
        type: String,
        default: ""
    },

    progress: {
        type: Number,
        default: 0
    },

    quarter: {
        type: String,
        default: "Q1"
    },

    sharedGoal: {
        type: Boolean,
        default: false
    }

}, { timestamps: true })

module.exports = mongoose.model("Goal", goalSchema)