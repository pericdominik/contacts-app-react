import { createBrowserRouter } from "react-router-dom";
import ContactsPage from "./routes/ContactsPage";
import LoginPage from "./routes/LoginPage";
import NewContactPage from "./routes/NewContactPage";
import ContactDetailsPage from "./routes/ContactDetailsPage";
import EditContactPage from "./routes/EditContactPage";
import AppLayout from "../components/AppLayout";
import NotFound from "../components/NotFound";

const router = createBrowserRouter([
    {path:'/', element: <ContactsPage />},
    {path:'/login', element: <LoginPage />},
    {element:<AppLayout />, children:[
        {path:'/contacts', element: <ContactsPage />},
        {path:'/contacts/new', element: <NewContactPage />},
        {path:'/contacts/:contactId', element: <ContactDetailsPage />},
        {path:'/contacts/:contactId/edit', element: <EditContactPage />},
    ]},
    {path:'*', element: <NotFound />},
])

export default router;