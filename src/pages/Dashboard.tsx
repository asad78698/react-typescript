import { type AppDispatch, type RootState } from "../app/store"
import { useDispatch, useSelector } from "react-redux"
import { logout } from "../features/auth/authSlice"
import { Link, useNavigate } from "react-router-dom"
import Button from "../components/Button"
import { usedeleteTask, useTask } from "../hooks/useTasks"

const Dashboard = () => {
    const { data: tasks, isLoading, error } = useTask();
    const user = useSelector((state: RootState) => state.auth.user)
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const Handlelogout = () => {
        dispatch(logout());
        navigate("/register")
    }

    const { mutate: deleteTaskMutate } = usedeleteTask()

    const deletTask = (id:number)=>{
      deleteTaskMutate(id)
      navigate("/home")
    }

    if (isLoading) {
        return <p>Loading tasks...</p>;
    }

    if (error) {
        return <p>Error fetching tasks</p>;
    }

    return (
        <>
            <div>
                {user ? (<>
                    <div className="flex flex-col justify-center items-center p-4 w-fit">
                        <p><strong>Welcome</strong>, {user.name}</p>
                        <p><strong>Email</strong> {user.email}</p>
                        <Button btn_text="Logout" onClick={Handlelogout} />
                    </div>
                </>) : (<p>No user found</p>)}
            </div>
            {tasks?.length ? (
                <ul className="p-4 flex flex-row justify-center items-center">
                    {tasks.map((task) => (
                        <>
                        <li key={task.id}>
                            <p>{task.id}</p>
                            <h3 className="font-semibold">{task.title}</h3>
                            <p className="text-gray-600">{task.description}</p>
                            <p className="text-sm text-gray-400">📅 {task.due_date}</p>
                        </li>
                        <div className="flex  flex-col">
                        {task.id != null && (
                          <>
                            <Link to={`/update-task/${task.id}`}>Update Task</Link>
                            <Button btn_text="delete" onClick={() => deletTask(task.id as number)} />
                          </>
                        )}
                        </div> 
                        </>
                    ))}
                </ul>
            ) : <p>No Task Found</p>}
        </>
    )
}

export default Dashboard