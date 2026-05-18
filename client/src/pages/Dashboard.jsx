import { saveAs } from "file-saver"

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts"

import { useEffect, useState } from "react"

import axios from "axios"

function Dashboard() {

    const user = JSON.parse(
        localStorage.getItem("user")
    )
    const isAdmin = user.role === "admin"

    const isManager = user.role === "manager"

    const isEmployee = user.role === "employee"

    const token = localStorage.getItem("token")

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [thrustArea, setThrustArea] = useState("")
    const [uom, setUom] = useState("")
    const [target, setTarget] = useState("")
    const [weightage, setWeightage] = useState("")
    const [sharedGoal, setSharedGoal] = useState(false)

    const [goals, setGoals] = useState([])

    const fetchGoals = async () => {

        try {

            const res = await axios.get(
                "https://goaltrackerportal.onrender.com/api/goals",
                {
                    headers: {
                        authorization: token
                    }
                }
            )

            setGoals(res.data)

        }

        catch {

            alert("Failed to fetch goals")

        }

    }

    useEffect(() => {

        fetchGoals()

    }, [])

    const createGoal = async () => {

        try {

            await axios.post(
                "https://goaltrackerportal.onrender.com/api/goals/create",

                {
                    title,
                    description,
                    thrustArea,
                    uom,
                    target: Number(target),
                    weightage: Number(weightage),
                    sharedGoal
                },

                {
                    headers: {
                        authorization: token
                    }
                }
            )

            alert("Goal Created")

            fetchGoals()

        }

        catch (err) {

            alert(
                err.response.data.message
            )

        }

    }
    const updateGoal = async (goal) => {

        try {

            await axios.put(

                `https://goaltrackerportal.onrender.com/api/goals/${goal._id}`,

                {
                    achievement: goal.newAchievement,
                    status: goal.newStatus,
                    managerComment: goal.managerCommentInput
                },

                {
                    headers: {
                        authorization: token
                    }
                }

            )

            alert("Goal Updated")

            fetchGoals()

        }

        catch {

            alert("Update Failed")

        }

    }

    const approveGoal = async (id) => {

        try {

            await axios.put(

                `https://goaltrackerportal.onrender.com/api/goals/approve/${id}`,

                {},

                {
                    headers: {
                        authorization: token
                    }
                }

            )

            alert("Goal Approved")

            fetchGoals()

        }

        catch {

            alert("Approval Failed")

        }

    }

    const unlockGoal = async (id) => {

        try {

            await axios.put(

                `https://goaltrackerportal.onrender.com/api/goals/unlock/${id}`,

                {},

                {
                    headers: {
                        authorization: token
                    }
                }

            )

            alert("Goal Unlocked")

            fetchGoals()

        }

        catch {

            alert("Unlock Failed")

        }

    }

    const exportCSV = () => {

        const csvRows = [

            [
                "Title",
                "Description",
                "Target",
                "Achievement",
                "Progress",
                "Status"
            ].join(",")

        ]

        goals.forEach((goal) => {

            csvRows.push(

                [
                    goal.title,
                    goal.description,
                    goal.target,
                    goal.achievement,
                    goal.progress,
                    goal.status
                ].join(",")

            )

        })

        const csvData = new Blob(
            [csvRows.join("\n")],
            {
                type: "text/csv"
            }
        )

        saveAs(
            csvData,
            "goal-report.csv"
        )

    }

    const chartData = [

        {
            name: "Completed",
            value: goals.filter(
                (g) => g.status === "Completed"
            ).length
        },

        {
            name: "On Track",
            value: goals.filter(
                (g) => g.status === "On Track"
            ).length
        },

        {
            name: "Not Started",
            value: goals.filter(
                (g) => g.status === "Not Started"
            ).length
        }

    ]

    return (


        <div className="min-h-screen bg-gray-100 p-8">

            <div className="bg-white p-6 rounded-xl shadow mb-8">

                <h1 className="text-4xl font-bold mb-2">

                    {isAdmin && "Admin Dashboard"}

                    {isManager && "Manager Dashboard"}

                    {isEmployee && "Employee Dashboard"}

                </h1>

                <p>
                    Welcome {user.name}
                </p>

                <p className="mb-6">
                    Role: {user.role}
                </p>

                {isAdmin && (

                    <div className="bg-red-100 p-4 rounded mb-5">

                        <h2 className="text-xl font-bold">
                            Admin Controls Enabled
                        </h2>

                        <p>
                            You can unlock and manage all goals.
                        </p>

                    </div>

                )}

                {isManager && (

                    <div className="bg-blue-100 p-4 rounded mb-5">

                        <h2 className="text-xl font-bold">
                            Manager Controls Enabled
                        </h2>

                        <p>
                            You can approve employee goals.
                        </p>

                    </div>

                )}

                {isEmployee && (

                    <div className="bg-green-100 p-4 rounded mb-5">

                        <h2 className="text-xl font-bold">
                            Employee Workspace
                        </h2>

                        <p>
                            Create and update your quarterly goals.
                        </p>

                    </div>

                )}

                <button

                    onClick={() => {

                        localStorage.clear()

                        window.location.href = "/"

                    }}

                    className="mt-4 mb-6 bg-red-500 text-white px-5 py-2 rounded"

                >

                    Logout

                </button>

                <button

                    onClick={exportCSV}

                    className="ml-4 bg-blue-600 text-white px-5 py-2 rounded"

                >

                    Export Report

                </button>

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        placeholder="Goal Title"
                        className="border p-3 rounded"
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Description"
                        className="border p-3 rounded"
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Thrust Area"
                        className="border p-3 rounded"
                        onChange={(e) =>
                            setThrustArea(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="UOM"
                        className="border p-3 rounded"
                        onChange={(e) =>
                            setUom(e.target.value)
                        }
                    />

                    <input
                        type="number"
                        placeholder="Target"
                        className="border p-3 rounded"
                        onChange={(e) =>
                            setTarget(e.target.value)
                        }
                    />

                    <input
                        type="number"
                        placeholder="Weightage"
                        className="border p-3 rounded"
                        onChange={(e) =>
                            setWeightage(e.target.value)
                        }
                    />

                    <div className="flex items-center gap-3">

                        <input
                            type="checkbox"
                            onChange={(e) =>
                                setSharedGoal(e.target.checked)
                            }
                        />

                        <label>
                            Shared Goal
                        </label>

                    </div>

                </div>
                <div className="bg-white p-6 rounded-xl shadow mb-8">

                    <h2 className="text-2xl font-bold mb-5">
                        Goal Analytics
                    </h2>

                    <div className="h-[300px]">

                        <ResponsiveContainer width="100%" height="100%">

                            <PieChart>

                                <Pie
                                    data={chartData}
                                    dataKey="value"
                                    outerRadius={100}
                                    label
                                >

                                    <Cell fill="#16a34a" />
                                    <Cell fill="#2563eb" />
                                    <Cell fill="#dc2626" />

                                </Pie>

                                <Tooltip />

                            </PieChart>

                        </ResponsiveContainer>

                    </div>

                </div>
                <button
                    onClick={createGoal}
                    className="mt-5 bg-black text-white px-6 py-3 rounded"
                >
                    Create Goal
                </button>

            </div>

            <div className="grid grid-cols-3 gap-5">

                {goals.map((goal) => (

                    <div
                        key={goal._id}
                        className="bg-white p-5 rounded-xl shadow"
                    >

                        <h2 className="text-2xl font-bold mb-2">
                            {goal.title}
                        </h2>

                        <p>
                            {goal.description}
                        </p>

                        <p className="mt-2">
                            Thrust Area:
                            {" "}
                            {goal.thrustArea}
                        </p>

                        <p>
                            Unit of Measurement:
                            {" "}
                            {goal.uom}
                        </p>

                        <p>
                            Target:
                            {" "}
                            {goal.target}
                        </p>

                        <p>
                            Weightage:
                            {" "}
                            {goal.weightage}
                        </p>

                        <p>

                            Shared Goal:
                            {" "}

                            {goal.sharedGoal ? "Yes" : "No"}

                        </p>

                        <p>
                            Status:
                            {" "}
                            {goal.status}
                        </p>

                        <p>
                            Progress:
                            {" "}
                            {Math.round(goal.progress || 0)}%
                        </p>
                        <div className="w-full bg-gray-300 rounded-full h-4 mt-2 mb-3">

                            <div

                                className="bg-green-600 h-4 rounded-full"

                                style={{
                                    width: `${goal.progress || 0}%`
                                }}

                            >

                            </div>

                        </div>
                        <p>
                            Manager Comment:
                            {" "}
                            {goal.managerComment || "No Comment"}
                        </p>
                        <input
                            disabled={goal.locked}
                            type="text"
                            placeholder="Manager Comment"
                            className="border p-2 rounded w-full mb-3"
                            onChange={(e) =>
                                setGoals(
                                    goals.map((g) =>
                                        g._id === goal._id
                                            ? {
                                                ...g,
                                                managerCommentInput: e.target.value
                                            }
                                            : g
                                    )
                                )
                            }
                        />
                        <div className="mt-4">

                            <input
                                disabled={goal.locked}
                                type="number"
                                placeholder="Achievement"
                                className="border p-2 rounded w-full mb-2"
                                onChange={(e) =>
                                    setGoals(
                                        goals.map((g) =>
                                            g._id === goal._id
                                                ? {
                                                    ...g,
                                                    newAchievement: e.target.value
                                                }
                                                : g
                                        )
                                    )
                                }
                            />

                            <select
                                disabled={goal.locked}
                                className="border p-2 rounded w-full mb-2"
                                onChange={(e) =>
                                    setGoals(
                                        goals.map((g) =>
                                            g._id === goal._id
                                                ? {
                                                    ...g,
                                                    newStatus: e.target.value
                                                }
                                                : g
                                        )
                                    )
                                }
                            >

                                <option>
                                    Select Status
                                </option>

                                <option>
                                    Not Started
                                </option>

                                <option>
                                    On Track
                                </option>

                                <option>
                                    Completed
                                </option>

                            </select>

                            <button

                                disabled={goal.locked}
                                onClick={() =>
                                    updateGoal(goal)
                                }

                                className="bg-black text-white px-4 py-2 rounded w-full"

                            >

                                {goal.locked ? "Goal Locked" : "Update Goal"}

                            </button>

                            {!goal.locked && (

                                <button

                                    onClick={() =>
                                        approveGoal(goal._id)
                                    }

                                    className="bg-green-600 text-white px-4 py-2 rounded w-full mt-3"

                                >

                                    Approve Goal

                                </button>

                            )}
                            {goal.locked && (

                                <button

                                    onClick={() =>
                                        unlockGoal(goal._id)
                                    }

                                    className="bg-yellow-500 text-white px-4 py-2 rounded w-full mt-3"

                                >

                                    Unlock Goal

                                </button>

                            )}

                        </div>


                    </div>

                ))}

            </div>

        </div >

    )

}

export default Dashboard