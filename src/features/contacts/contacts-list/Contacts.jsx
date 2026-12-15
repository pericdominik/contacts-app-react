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
            <ul>
                {contacts.map((contact) => (
                    <li key={contact.id}>
                        <Link to={`/contacts/&{contact.id}`}>
                            {contact.firstName} {contact.lastName}, 
                        </Link>
                        { contact.address}, {contact.mobile}, {contact.email}, OIB: {contact.oib}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Contacts;