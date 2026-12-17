import { createContext, useState } from "react"

const TEST_USER = { username: 'admin', password: 'asdfasdf'}

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    })

    const login = (username, password) => {
        if(username === TEST_USER.username && password === TEST_USER.password){
            const loggedUser = { username };
            localStorage.setItem("user", JSON.stringify(loggedUser));
            setUser(loggedUser);
            return true;
        }
        return false;
    }

    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

