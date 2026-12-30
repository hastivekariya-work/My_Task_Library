import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filepath = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filepath);

const filePath = path.join(__dirname, "contact.json");

// read the file
export const getAllContacts = () => {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
};

// write in the file
export const saveContacts = (contacts) => {
  fs.writeFileSync(filePath, JSON.stringify(contacts, null, 2));
};
