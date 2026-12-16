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
            <h1 style={{ textAlign: "center"}}>Contacts</h1>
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
            <Link to="/contacts/new">New Contact</Link>
        </div>
    )
}

export default Contacts;