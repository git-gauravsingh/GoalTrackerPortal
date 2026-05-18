import { useState } from "react"
import axios from "axios"

function Login() {

    const [isRegister, setIsRegister] = useState(false)

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [role, setRole] = useState("employee")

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

    const registerUser = async () => {

        try {

            await axios.post(
                "https://goaltrackerportal.onrender.com/api/auth/register",
                {
                    name,
                    email,
                    password,
                    role
                }
            )

            alert("Registration Successful")

            setIsRegister(false)

        }

        catch {

            alert("Registration Failed")

        }

    }

    return (

        <div className="h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white p-8 rounded-xl shadow-xl w-[400px]">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Goal Tracker
                </h1>

                {isRegister && (

                    <input
                        type="text"
                        placeholder="Enter Name"
                        className="w-full border p-3 rounded mb-4"
                        onChange={(e) => setName(e.target.value)}
                    />

                )}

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

                {isRegister && (

                    <select
                        className="w-full border p-3 rounded mb-4"
                        onChange={(e) => setRole(e.target.value)}
                    >

                        <option value="employee">
                            Employee
                        </option>

                        <option value="manager">
                            Manager
                        </option>

                        <option value="admin">
                            Admin
                        </option>

                    </select>

                )}

                {

                    isRegister

                        ?

                        <button
                            onClick={registerUser}
                            className="w-full bg-green-600 text-white p-3 rounded"
                        >
                            Register
                        </button>

                        :

                        <button
                            onClick={loginUser}
                            className="w-full bg-black text-white p-3 rounded"
                        >
                            Login
                        </button>

                }

                <p
                    className="text-center mt-5 cursor-pointer text-blue-600"
                    onClick={() =>
                        setIsRegister(!isRegister)
                    }
                >

                    {

                        isRegister

                            ?

                            "Already have an account? Login"

                            :

                            "Don't have an account? Register"

                    }

                </p>

            </div>

        </div>

    )

}

export default Login