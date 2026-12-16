import { Link } from "react-router-dom";


const Contacts = ({ contacts }) => {

    if(contacts.length === 0){
        return (
            <div>
                <p>No contacts to display!</p>
                <Link to="/contacts/new">Add new contact </Link>
            </div>
        )
    }

    return(
        <div>
            <h1>Contacts</h1>
            <Link to="/contacts/new">New Contact</Link>
            <ul>
                {contacts.map((contact) => (
                    <li key={contact.id}>
                        <Link to={`/contacts/${contact.id}`}>
                            {contact.firstName} {contact.lastName}, 
                        </Link>
                        
                        {contact.hasMobile && <span> Mobitel: {contact.mobile}</span>}
                        {contact.hasEmail && <span> Email: {contact.email}</span>}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Contacts;