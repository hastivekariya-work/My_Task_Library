import {
  addContact,
  listContact,
  findContact,
  deleteContact,
} from "./service.js";

// add contact display result
export const add = (name, email) => {
  try {
    const contact = addContact(name, email);

    console.log("\nContact added successfully!");
    console.log(contact);
  } catch (error) {
    console.error(error.message);
  }
};

// list contact display result
export const list = () => {
  const contactlist = listContact();

  console.log("\n--- Contact List ---");

  if (contactlist.length === 0) {
    console.log("No contacts available.");
    return;
  }
  console.table(contactlist);
};

// find contact display result
export const find = (id) => {
  const contact = findContact(id);

  if (!contact) {
    console.log("Contact not found!");
    return;
  }

  console.log("\nContact Found:");
  console.log(contact);
};

// delete contact display result
export const remove = (id) => {
  const deleted = deleteContact(id);

  if (!deleted) {
    console.log("Contact Not Found !");
    return;
  }

  console.log("Contact deleted successfully!");
};
