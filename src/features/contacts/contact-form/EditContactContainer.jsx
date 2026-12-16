import { useNavigate, useParams } from "react-router-dom";
import ContactForm from "./ContactForm";
import { getContactById, updateContact } from "../api/contactsStorage";
import { Button, message, Result } from "antd";


const EditContactContainer = () => {
    const navigate = useNavigate();
    const { contactId } = useParams();
    const contact = getContactById(contactId);

    const handleSubmit = (values) => {
        updateContact(contactId, values);
        message.success("Contact updated")
        navigate(`/contacts/${contactId}`)
    }

    const handleCancel = () => {
        navigate(`/contacts/${contactId}`)
    }

    if(!contact){
        return(
            <Result 
                status="404"
                title="Contact not found"
                extra={
                    <Button type="primary" onClick={() => navigate("/contacts")}>Back on Posts</Button> 
                }
            />
        )        
    }

    return <ContactForm initialValues={contact} onSubmit={handleSubmit} onCancel={handleCancel} />
}

export default EditContactContainer;