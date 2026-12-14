
export function getContacts(){
    const data = localStorage.getItem("contacts");
    if(data === null){
        return [];
    }
    return JSON.parse(data);
}

export function getContactById(id){
    const contacts = getContacts();
    return contacts.find((contact) => contact.id === id);
}

export function addContact(contact){
    const contacts= getContacts();
    const newContact = {...contact, id: Date.now().toString()}
    localStorage.setItem("contacts", JSON.stringify([...contacts,newContact]))
    return newContact;
}

export function updateContact(id, data){
    const contacts = getContacts()
    const updated = contacts.map((contact) => {
        if(contact.id === id){
            return {...data, id: id}
        }
        return contact;
    })
    localStorage.setItem("contacts", JSON.stringify(updated));
    return getContactById(id);
}

export function deleteContact(id){
    const contacts = getContacts();
    const remaining = contacts.filter((contact) => contact.id !== id);
    localStorage.setItem("contacts", JSON.stringify(remaining));
}
