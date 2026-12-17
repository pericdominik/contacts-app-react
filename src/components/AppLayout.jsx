import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/context/useAuth";
import { Button } from "antd";

const AppLayout = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    return (
        <div>
            <nav style={{ display: 'flex', gap: 20, marginBottom: 12}}> 
                <Link to="/contacts">Contacts</Link>
                <Link to="/contacts/new">New Contact</Link>
                <Button onClick={handleLogout}>Logout</Button>
            </nav>
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default AppLayout;