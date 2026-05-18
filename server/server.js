const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

require("dotenv").config()

const authRoutes = require("./routes/authRoutes")
const goalRoutes = require("./routes/goalRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/goals", goalRoutes)

app.get("/", (req, res) => {
    res.send("Backend Running Successfully")
})

mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log("MongoDB Connected")

    app.listen(5000, () => {
        console.log("Server Running")
    })

})

.catch((err) => {
    console.log(err)
})