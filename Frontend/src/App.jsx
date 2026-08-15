import './App.scss'
import { Routes, Route, Link } from "react-router-dom";
import ProtectedRoute from '../routes/ProtectedRoutes.jsx';
import Home from "../pages/Student/Home/Home.jsx"
import Dashboard from '../pages/Admin/Dashboard/Dashboard.jsx';
import Login from '../pages/Login/Login.jsx';
import Compilation from '../pages/Student/Compilation/Compilation.jsx';

function App() {

    return (
        <Routes>
            <Route path="/" element={<ProtectedRoute allowedRoles={["student"]} > <Home /> </ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]} > <Dashboard /> </ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/compiler/:language/:section/:level/:questionNo" element={<Compilation />} />
        </Routes>
    )
}

export default App;
