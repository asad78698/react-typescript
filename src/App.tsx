
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import AddTask from "./pages/AddTask"
import UpdateTask from "./pages/UpdateTask"
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={"/login"} />} />
        <Route path="/register" element={<Register/>}/>
        <Route path="/home" element={<Dashboard/>}/>
        <Route path="/add-task" element={<AddTask/>}/>
        <Route path="/update-task/:id" element={<UpdateTask/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App