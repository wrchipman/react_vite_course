# Lesson 15 sample answers

- Snapshot: the values one render has. They stay the same for that render, even after a setter is called.
- Closure: a function that keeps hold of the variables that existed where it was made.
- Stale value: a value from an older render being used after the state has moved on.

## Catch the Old Value

Starting with 3 movies: all three logs show 3 and the screen shows 4 cards.
The handler and its timer belong to the render where the list had 3 movies.
