import { Link, Outlet } from "react-router-dom";

const AppLayout = () => {

    return (
        <div>
            <nav style={{ display: 'flex', gap: 20, marginBottom: 12}}> 
                <Link to="/contacts">Contacts</Link>
                <Link to="/contacts/new">New Contact</Link>
            </nav>
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default AppLayout;