import React, { useState, useEffect } from "react"
import Input from "../components/Input"
import Button from "../components/Button"
import type { CreateTask } from "../types/tasksTypes"
import { useAddTask } from "../hooks/useTasks"
import { useNavigate } from "react-router-dom"

const AddTask = () => {
    const { mutate, isPending, isError, error, isSuccess } = useAddTask()
    const [title, settitle] = useState("")
    const [description, setdescription] = useState("")
    const [due_date, set_due_date] = useState("")
    const nav = useNavigate();

    const handleTaskForm = (e: React.FormEvent) => {
        e.preventDefault();
        
        const newTask :CreateTask = {
            title,
            description,
            due_date
        }
        mutate(newTask)
        nav('/home')
    }

    useEffect(() => {
        if (isSuccess) {
          const timer = setTimeout(() => {
            nav("/home");
          }, 1500); // 1.5 second baad redirect
          return () => clearTimeout(timer);
        }
      }, [isSuccess, nav]);

    return (
        <div className="flex flex-col h-96 justify-center items-center">
            <div className="mt-3">
                <h2 className='text-2xl text-center'>Add Task</h2>
            </div>
            <div className="mt-3 w-[]">
                <form action="" onSubmit={handleTaskForm} >
                    <div className="mt-3">
                        <Input name='title' value={title} onChange={(e) => settitle(e.target.value)} />
                    </div>
                    <div className="mt-3">
                        <Input name='description' value={description} onChange={(e) => setdescription(e.target.value)} />
                    </div>
                    <div className="mt-3">
                        <Input name='title' type="date" value={due_date} onChange={(e) => set_due_date(e.target.value)} />
                    </div>
                    
                    <div className="mt-3">
                        <Button btn_text={isPending? "Adding" : "Add Task"} type="submit" />
                    </div>
                </form>
                <div className="mt-3">
                 {isSuccess && <p className="text-green-500">Task added successfully!</p>}
                 {isError && <p className="text-red-500">Error: {String(error)}</p>}
                </div>
            </div>
        </div>
    )
}

export default AddTask