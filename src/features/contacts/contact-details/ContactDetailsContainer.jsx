import { useNavigate, useParams } from "react-router-dom"
import { getContactById } from "../api/contactsStorage";
import { Button, Result } from "antd";
import ContactDetails from "./ContactDetails";

const ContactDetailsContainer = () => {
    const {contactId} = useParams();
    const contact = getContactById(contactId);

    const navigate = useNavigate();

    if(!contact){
        <Result 
            status="404"
            title="Contact not found"
            extra= {
                <Button type="primary" onClick={() => navigate("/contacts")}>Back on Posts</Button>
            }
        />
    }

    return (
        <div>
            <ContactDetails contact={contact} /> 
        </div>
    )
}

export default ContactDetailsContainer;