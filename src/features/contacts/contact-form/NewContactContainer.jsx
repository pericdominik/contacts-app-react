import { useNavigate } from "react-router-dom";
import ContactForm from "./ContactForm";
import { addContact } from "../api/contactsStorage";
import { message } from "antd";


const NewContactContainer = () => {
    const navigate = useNavigate();

    const handleSubmit = (values) => {
        const newContact = addContact(values);
        message.success("Contact added successfully")
        navigate(`/contacts/${newContact.id}`)
    }

    return <ContactForm onSubmit={handleSubmit} onCancel={() => navigate('/contacts')} />
}

export default NewContactContainer;