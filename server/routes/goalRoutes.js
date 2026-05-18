
const express = require("express")

const Goal = require("../models/Goal")
const Audit = require("../models/Audit")
const auth = require("../middleware/auth")

const router = express.Router()

router.post("/create", auth, async (req, res) => {

    try {

        const {
            title,
            description,
            thrustArea,
            uom,
            target,
            weightage,
            sharedGoal
        } = req.body

        const existingGoals = await Goal.find({
            employeeId: req.user.id
        })

        if (existingGoals.length >= 8) {
            return res.status(400).json({
                message: "Maximum 8 goals allowed"
            })
        }

        if (weightage < 10) {
            return res.status(400).json({
                message: "Minimum weightage is 10"
            })
        }

        const totalWeightage =
            existingGoals.reduce(
                (acc, goal) => acc + goal.weightage,
                0
            ) + weightage

        if (totalWeightage > 100) {
            return res.status(400).json({
                message: "Total weightage exceeded 100"
            })
        }

        const goal = await Goal.create({

            employeeId: req.user.id,

            title,
            description,
            thrustArea,
            uom,
            target,
            target,
            weightage,
            sharedGoal

        })

        await Audit.create({

            userId: req.user.id,

            action: "Created Goal",

            goalId: goal._id

        })

        res.status(201).json(goal)

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

})

router.get("/", auth, async (req, res) => {

    try {

        const goals = await Goal.find({
            employeeId: req.user.id
        })

        res.json(goals)

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

})

router.put("/:id", auth, async (req, res) => {

    try {

        const {
            achievement,
            status,
            managerComment
        } = req.body

        const existingGoal = await Goal.findById(
            req.params.id
        )

        if (existingGoal.locked) {

            return res.status(400).json({
                message: "Goal Locked By Manager"
            })

        }

        let progress =
            (achievement / existingGoal.target) * 100

        if (progress > 100) {
            progress = 100
        }
        const goal = await Goal.findByIdAndUpdate(

            req.params.id,

            {
                achievement,
                status,
                progress,
                managerComment
            },

            {
                new: true
            }

        )

        res.json(goal)

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

})

router.put("/approve/:id", auth, async (req, res) => {

    try {

        const goal = await Goal.findByIdAndUpdate(

            req.params.id,

            {
                approved: true,
                locked: true
            },

            {
                new: true
            }

        )

        await Audit.create({

            userId: req.user.id,

            action: "Updated Goal",

            goalId: goal._id

        })

        res.json(goal)

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

})

router.put("/unlock/:id", auth, async (req, res) => {

    try {

        const goal = await Goal.findByIdAndUpdate(

            req.params.id,

            {
                locked: false,
                approved: false
            },

            {
                new: true
            }

        )

        res.json(goal)

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

})

router.get("/audit/history", auth, async (req, res) => {

    try {

        const audits = await Audit.find()
            .populate("goalId")
            .sort({ timestamp: -1 })

        res.json(audits)

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        })

    }

})

module.exports = router