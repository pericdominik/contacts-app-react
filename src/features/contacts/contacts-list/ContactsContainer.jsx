import { useState } from "react"
import { getContacts } from "../api/contactsStorage";
import Contacts from "./Contacts";

const ContactsContainer = () => {
    
    const [contacts] = useState(() => getContacts());

    return(
        <div>
            <Contacts contacts={contacts} />
        </div>
    )
}

export default ContactsContainer;