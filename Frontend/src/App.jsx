import './App.scss'
import { Routes, Route, Link } from "react-router-dom";
import ProtectedRoute from '../routes/ProtectedRoutes.jsx';
import Home from "../pages/Home/Home.jsx"
import Login from '../pages/Login/Login.jsx';
import Compilation from '../pages/Compilation/Compilation.jsx';

function App() {

    return (
        <Routes>
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/compiler/:language/:section/:level/:questionNo" element={<Compilation />} />
        </Routes>
    )
}

export default App
