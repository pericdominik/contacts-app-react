import { useNavigate, useParams } from "react-router-dom"
import { deleteContact, getContactById } from "../api/contactsStorage";
import { Button, message, Result } from "antd";
import ContactDetails from "./ContactDetails";

const ContactDetailsContainer = () => {
    const {contactId} = useParams();
    const contact = getContactById(contactId);

    const navigate = useNavigate();

    const handleDelete= () => {
        deleteContact(contact.id);
        message.success('Contact removed');
        navigate('/contacts');
    }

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
            <ContactDetails contact={contact} onDelete={handleDelete} /> 
        </div>
    )
}

export default ContactDetailsContainer;