import { useSelector, useDispatch } from "react-redux";
import { type RootState,  type AppDispatch } from "../App/store";
import { logout } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";
import Button from "../components/Button";

const Dashboard = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const tasks = [
    { id: 1, title: "Learn React", description: "Study React fundamentals", due_date: "2025-10-01" },
    { id: 2, title: "Build a Task App", description: "Create a CRUD task manager", due_date: "2025-10-05" },
    { id: 3, title: "Practice Redux", description: "Learn global state management", due_date: "2025-10-07" },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div>
      <div className="flex flex-col justify-center items-center p-4">
        <p><strong>Welcome</strong> {user?.name || "Guest"}</p>
        <p><strong>Email</strong> {user?.email || "user@gmail.com"}</p>
        <Button btn_text="Logout" onClick={handleLogout} />
      </div>

      <h2 className="text-center text-2xl p-4">Find Your All Tasks Here</h2>

      {tasks.length ? (
        <ul className="p-4 flex gap-4 justify-center items-center">
          {tasks.map((task) => (
            <li key={task.id} className="border rounded-xl p-4 shadow">
              <p className="text-gray-500">ID: {task.id}</p>
              <h3 className="font-semibold text-lg">{task.title}</h3>
              <p className="text-gray-600">{task.description}</p>
              <p className="text-sm text-gray-400">📅 {task.due_date}</p>

              <div className="flex gap-2 mt-2">
                <Link to={`/update-task/${task.id}`}>
                  <Button type="button" btn_text="Update Task" />
                </Link>
                <Button
                  btn_text="Delete"
                  onClick={() => alert(`Task with ID ${task.id} deleted!`)}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-600">No Tasks Found</p>
      )}
    </div>
  );
};

export default Dashboard;
