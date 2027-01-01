# Lesson 1b solutions

## Core challenge
The component is BookClub.jsx. Also set `<title>Book Club</title>` in index.html.

## Stretch challenge
Console: "Target container is not a DOM element."
index.html has id="app" while src/main.jsx looks for "root". Set the id back to root.

## Break it and read it (homework 4)
- Missing closing h1 tag: Vite cannot read the file, so a red box covers the page
  and the terminal repeats the message.
- A name that does not exist: blank page, "ReferenceError" in the browser console,
  and npm run lint reports no-undef.

## From index.html to the heading (homework 5)
index.html has an empty div with the id root and a script tag for src/main.jsx.
main.jsx finds the div and renders App inside it. App returns the heading.
