import { saveContacts, getAllContacts } from "./repository.js";

// add contact logic
export const addContact = (name, email) => {
  try {
    if (!name || !email) {
      console.error("Name and Email are Required !");
    }

    const contacts = getAllContacts();

    const newContact = {
      id: contacts.length > 0 ? Math.max(...contacts.map((c) => c.id)) + 1 : 1,
      name: name.trim(),
      email: email.trim(),
    };

    contacts.push(newContact);
    saveContacts(contacts);
    return newContact;
  } catch (error) {
    console.log("Something Went Wrong !!");
  }
};

// list contact logic
export const listContact = () => {
  return getAllContacts();
};

// find contact by id
export const findContact = (id) => {

  const contacts = getAllContacts();
  return contacts.find((contact) => contact.id === Number(id));

};

// delete contact using id
export const deleteContact = (id) => {

    const existingContacts = getAllContacts()
    const filteredContacts = existingContacts.filter(contact => contact.id !== Number(id))

    if (existingContacts.length === filteredContacts.length) {
        return false;
    }
    saveContacts(filteredContacts)
    return true
};
