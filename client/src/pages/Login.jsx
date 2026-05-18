import { useState } from "react"
import axios from "axios"

function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const loginUser = async () => {

        try {

            const res = await axios.post(
                "https://goaltrackerportal.onrender.com/api/auth/login",
                {
                    email,
                    password
                }
            )

            localStorage.setItem(
                "token",
                res.data.token
            )

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            )

            window.location.href = "/dashboard"

        }

        catch {

            alert("Login Failed")

        }

    }
    return (

        <div className="h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white p-8 rounded-xl shadow-xl w-[400px]">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Goal Tracker Login
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    className="w-full border p-3 rounded mb-4"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    className="w-full border p-3 rounded mb-4"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={loginUser}
                    className="w-full bg-black text-white p-3 rounded"
                >
                    Login
                </button>

            </div>

        </div>

    )

}

export default Login