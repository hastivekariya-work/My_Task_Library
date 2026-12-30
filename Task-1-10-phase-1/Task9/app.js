import { add, list, find, remove } from "./controller.js";

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case "add":
    add(args[1], args[2]);
    break;

  case "list":
    list();
    break;

  case "find":
    find(args[1]);
    break;

  case "remove":
    remove(args[1]);
    break;

  default:
    console.log(`

===== CONTACT MANAGEMENT APP =====

Available Commands:

1. Add Contact:
   Ex : node app.js add "John Doe" "john@gmail.com"

2. List Contacts:
   Ex : node app.js list

3. Find Contact:
   Ex : node app.js find 1

4. Delete Contact:
   Ex : node app.js remove 1

==================================
       
`);
}
