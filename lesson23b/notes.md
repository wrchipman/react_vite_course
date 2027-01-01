# Lesson 23b solutions

The code assignments are project work on branch lesson23.

## Public or Secret

| Value | Browser code? | What a stranger could do with it |
| --- | --- | --- |
| Shop phone number | Yes | Ring the shop, which is what it is for. |
| Database password | No | Read, change or delete customer and order data. |
| Address of the menu API | Yes | Read the public menu. The API must still guard anything private. |
| Key that sends billed text messages | No | Send messages at the shop's expense. |
| Map key limited to the shop's site | Yes | Little, as long as the limit is enforced by the map service. |
| Manager's sign-in password | No | Sign in as the manager. |

## Words in your own terms

- Ignoring .env keeps it out of Git, but the build copies a VITE_ value into the JavaScript that visitors download.
- The host looks for a file at that address, and only index.html exists until a rewrite answers with it.
- The old value is written into the built files, so they have to be built again.
