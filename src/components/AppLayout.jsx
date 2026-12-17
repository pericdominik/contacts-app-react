import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/context/useAuth";
import { Button, Layout, Menu } from "antd";

const { Header, Content } = Layout

const AppLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    
    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    const items= [
        {key: "/contacts", label:<Link to="/contacts">Contacts</Link>},
        {key: "/contacts/new", label:<Link to="/contacts/new">New Contact</Link>}
    ]
    return (
        <Layout style={{ minHeight: "100vh"}}>
            <Header style={{ display: 'flex', gap: 20, marginBottom: 12, alignItems: "center", borderRadius: 8}}> 
                <Menu
                    theme="dark"
                    mode="horizontal"
                    items={items}
                    style={{flex:1, minWidth: 0}}
                />    
                <span style={{color: "white", marginRight: 10}}>{user?.username}</span>
                <Button onClick={handleLogout}>Logout</Button>
            </Header>
            <Content style={{ padding: 20 }}>
                <Outlet />
            </Content>
        </Layout>
    )
}

export default AppLayout;