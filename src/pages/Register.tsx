
import React, { useState, } from "react"
import Input from "../components/Input"
import Button from "../components/Button"
import { useDispatch } from "react-redux"

import { login } from "../features/auth/authSlice"
import type { AppDispatch } from "../app/store"
import { useNavigate } from "react-router-dom"

const Register = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    const handleRegister = (e: React.FormEvent) => {
        try {
            e.preventDefault();
            console.log(name,email,password);
            dispatch(login({ name: name, email, password }));
            console.log("User is logged in");
            navigate("/login");
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <div className="mt-2 mb-4">
                        <h2 className="text-2xl text-center">Register Here</h2>
                    </div>
                    <form onSubmit={handleRegister} action="#" method="POST" className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm/6 font-medium">
                                Enter Name
                            </label>
                            <div className="mt-2">
                                <Input name="name" onChange={(e) => setName(e.target.value)} value={name} />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm/6 font-medium">
                                Email address
                            </label>
                            <div className="mt-2">
                                <Input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm/6 font-medium ">
                                    Password
                                </label>
                                <div className="text-sm">
                                    <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
                                        Forgot password?
                                    </a>
                                </div>
                            </div>
                            <div className="mt-2">
                                <Input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                            </div>
                        </div>

                        <div>
                            <Button type="submit" btn_text="Register" />
                        </div>
                    </form>

                    <p className="mt-10 text-center text-sm/6 text-gray-400">
                        Not a member?{' '}
                        <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
                            Start a 14 day free trial
                        </a>
                    </p>
                </div>
            </div></>
    )
}

export default Register