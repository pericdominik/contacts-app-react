import { useState } from "react";
import { useAuth } from "../context/useAuth"
import { useNavigate } from "react-router-dom";
import LoginForm from "./LoginForm";


const LoginContainer = () => {
    const { login }= useAuth();
    const navigate = useNavigate();
    const [error, setError]= useState("");

    const handleSubmit = (values) => {
        const ok= login(values.username, values.password);

        if(ok) {
            navigate("/contacts/new");
        } else {
            setError("Incorrect username or password");
        }
    }
    return <LoginForm onSubmit={handleSubmit} error={error} />
}

export default LoginContainer;