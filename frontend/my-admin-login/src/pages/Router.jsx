import { Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import App from "./App.jsx";
import Admin from "./Admin.jsx";

export default function Router(){
    return(
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/admin" element={<Admin/>} />
        </Routes>
    )
    
}