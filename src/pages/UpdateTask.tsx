import React, { useEffect, useState } from "react"
import Button from "../components/Button"
import Input from "../components/Input"
import { useParams } from "react-router-dom"
import { updateFullTask, useSingleTask } from "../hooks/useTasks"

const UpdateTask = () => {
    const [title, settitle] = useState("")
    const [description, setdescription] = useState("")
    const [due_date, set_due_date] = useState("")

    const { id } = useParams<{ id: string }>();

    if (!id) {
        return <p>No ID Found</p>
    }

    const { data, isLoading, error } = useSingleTask(id)

    const {mutate, isPending, isError, isSuccess} = updateFullTask(id);

    useEffect(() => {
        if (data) {
            settitle(data.title)
            setdescription(data.description)
            set_due_date(data.due_date)
        }
    }, [data])

    const updateTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (id) {
            mutate({
                title,
                description,
                due_date
            });
        }
    }


    // if (isLoading) return <p>Loading...</p>
    // if (taskError) return <p>Error loading task</p>

    return (
        <div>  <div className="flex flex-col h-96 justify-center items-center">
            <div className="mt-3">
                <h2 className='text-2xl text-center'>Update Task</h2>
            </div>
            <div className="mt-3 w-[]">
                <form action="" onSubmit={updateTask} >
                    <input type="text" value={id} hidden />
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
                        <Button btn_text={isPending ? "Updating" : "Updated"} type="submit" />
                    </div>

                    <div className="mt-3">
                        {isSuccess && <p>Task Updated</p>}
                        {isError && <p>{String(error)}</p>}
                    </div>
                </form>
            </div>
        </div>
        </div>
    )
}



export default UpdateTask